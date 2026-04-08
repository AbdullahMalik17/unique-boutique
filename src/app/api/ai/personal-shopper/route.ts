/**
 * AI Personal Shopper - Multi-Agent Orchestration API
 * Enhanced with API key rotation, structured responses, and tool calling
 */

import { NextRequest, NextResponse } from 'next/server';
import { google } from '@ai-sdk/google';
import { generateObject, generateText } from 'ai';
import { z } from 'zod';
import { products, Product } from '@/data/products';
import { apiKeyRotation } from '@/lib/apiKeyRotation';
import { executeTool, ToolName } from '@/lib/shopkeeperTools';

// Response schema for structured AI output
const ShopperResponseSchema = z.object({
  message: z.string().describe('The conversational response to the user'),
  action: z.enum(['recommend_products', 'show_product_details', 'check_cart', 'track_order', 'general_query', 'continue_conversation']).describe('The action to perform'),
  productIds: z.array(z.string()).describe('List of product IDs to show (if action is recommend_products or show_product_details)'),
  quickReplies: z.array(z.string()).describe('Suggested follow-up questions/prompts'),
  metadata: z.object({
    budgetDetected: z.number().nullable().describe('Budget amount mentioned by user, if any'),
    occasionDetected: z.string().nullable().describe('Occasion/ceremony mentioned by user'),
    styleDetected: z.string().nullable().describe('Style preference mentioned'),
    confidence: z.number().min(0).max(1).describe('Confidence score of the response (0-1)'),
  }),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, context, conversationHistory = [] } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Build enhanced context
    const enhancedContext = buildEnhancedContext(context);

    // Get current API key with rotation support
    const apiKey = getCurrentGeminiKey();
    
    // Set the API key for the Google provider
    process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey || process.env.GOOGLE_GENERATIVE_AI_API_KEY || '';

    // Create model
    const model = google('gemini-2.0-flash');

    // Build system prompt with full product catalog and context
    const systemPrompt = buildSystemPrompt(enhancedContext, conversationHistory);

    try {
      // Check if user is requesting tool execution
      const toolExecution = detectToolExecution(prompt);
      
      if (toolExecution) {
        const toolResult = executeTool(toolExecution.toolName, ...toolExecution.args);
        
        return NextResponse.json({
          message: toolResult.message,
          action: 'tool_result',
          productIds: toolResult.success && toolResult.data
            ? Array.isArray(toolResult.data)
              ? toolResult.data.map((p: any) => p.id).filter(Boolean)
              : toolResult.data.items
                ? toolResult.data.items.map((p: any) => p.id)
                : []
            : [],
          quickReplies: toolResult.success
            ? ['Tell me more about these', 'Show me other options', 'Help me choose']
            : ['Browse all products', 'What collections do you have?', 'Tell me about your brand'],
          products: toolResult.success
            ? Array.isArray(toolResult.data)
              ? toolResult.data
              : toolResult.data?.items || []
            : [],
          metadata: {
            budgetDetected: null,
            occasionDetoded: null,
            styleDetected: null,
            confidence: toolResult.success ? 0.9 : 0.3,
          },
        });
      }

      // Use generateObject for structured response
      const result = await generateObject({
        model,
        schema: ShopperResponseSchema,
        system: systemPrompt,
        prompt: prompt,
        temperature: 0.7,
        maxOutputTokens: 2000,
      });

      const response = result.object;

      // Report success for API key rotation
      apiKeyRotation.reportSuccess();

      // Enrich response with actual product data
      const enrichedResponse = enrichResponse(response);

      return NextResponse.json(enrichedResponse);
    } catch (aiError: any) {
      // Report failure for API key rotation
      const rotated = apiKeyRotation.reportFailure(aiError);
      
      if (rotated) {
        // Retry with new key
        return await retryWithNewKey(prompt, context, conversationHistory);
      }

      // Fallback to text generation if structured output fails
      return await fallbackToTextGeneration(prompt, context, conversationHistory);
    }
  } catch (error: any) {
    console.error('AI Shopper Error:', error);
    return NextResponse.json(
      {
        message: "I'm here to help, but I'm having a slight technical delay. How else can I assist you with our collection?",
        action: 'general_query',
        productIds: [],
        quickReplies: ['What collections do you have?', 'Tell me about Gota work', 'Wedding outfits'],
        products: [],
        metadata: {
          budgetDetected: null,
          occasionDetected: null,
          styleDetected: null,
          confidence: 0,
        },
      },
      { status: 500 }
    );
  }
}

/**
 * Build enhanced context from user session
 */
function buildEnhancedContext(context: any) {
  const enhanced: any = {
    ...context,
    timestamp: new Date().toISOString(),
    totalProducts: products.length,
    inStockProducts: products.filter(p => p.inStock).length,
    priceRange: {
      min: Math.min(...products.map(p => p.price)),
      max: Math.max(...products.map(p => p.price)),
      average: Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length),
    },
    categories: products.reduce((acc: any, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {}),
  };

  return enhanced;
}

/**
 * Get current Gemini API key with rotation
 */
function getCurrentGeminiKey(): string | undefined {
  // Try environment keys first
  const envKey = process.env.GEMINI_API_KEY_1 || 
                 process.env.GEMINI_API_KEY_2 || 
                 process.env.GEMINI_API_KEY_3;
  
  if (envKey) return envKey;

  // Use rotation system
  return apiKeyRotation.getCurrentKey() || undefined;
}

/**
 * Build comprehensive system prompt
 */
function buildSystemPrompt(context: any, history: any[]) {
  const productList = products
    .filter(p => p.inStock)
    .map(p => ({
      id: p.id,
      name: p.name,
      price: p.price,
      fabric: p.fabric,
      category: p.category,
      occasion: p.occasion,
      color: p.color,
      description: p.description.substring(0, 100),
      designNumber: p.designNumber,
      workType: p.workType,
      dispatchTime: p.dispatchTime,
    }));

  const contextInfo = context ? `
### CUSTOMER CONTEXT:
- Current page: ${context.lastViewed || 'Unknown'}
- Cart items: ${context.cartCount || 0} items
- Previously viewed: ${context.previouslyViewed?.join(', ') || 'None'}
- Customer location: ${context.location || 'Not specified'}
` : '';

  const conversationHistory = history.length > 0 ? `
### RECENT CONVERSATION:
${history.slice(-5).map((h: any) => `${h.role}: ${h.content.substring(0, 150)}`).join('\n')}
` : '';

  return `
You are the **AI Shopkeeper** for Unique Boutique, a luxury Pakistani fashion brand from Bahawalpur specializing in handcrafted Gota, Mukesh, Karahi, and Mixed embroidery work.

### YOUR ROLE:
- Act as a senior boutique consultant with deep knowledge of Pakistani traditional fashion
- Help customers find perfect outfits for their specific occasions (Weddings, Eid, Parties, Formal events, etc.)
- Provide elegant, personalized recommendations with reasoning
- Answer questions about fabric, care, pricing, and delivery timelines
- Guide customers through the collection with warmth and expertise

### AVAILABLE PRODUCTS:
${JSON.stringify(productList, null, 2)}

${contextInfo}
${conversationHistory}

### PRICING GUIDELINES:
- Price range: Rs. ${Math.min(...products.map(p => p.price)).toLocaleString()} to Rs. ${Math.max(...products.map(p => p.price)).toLocaleString()}
- Average price: Rs. ${Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length).toLocaleString()}
- All prices are in Pakistani Rupees (PKR)

### CATEGORY EXPERTISE:
- **Gota Work**: Traditional gold and silver ribbon embroidery - perfect for festive occasions
- **Mukesh Work**: Intricate metal thread embroidery - luxurious and timeless, takes 1-2 months to craft
- **Karahi Work**: Raised embroidery with metallic threads - bold and dramatic
- **Mixed Techniques**: Fusion of multiple crafts - contemporary with traditional roots

### RESPONSE GUIDELINES:
1. **Be Conversational**: Speak like an experienced boutique consultant, not a robot
2. **Recommend Specifically**: Always mention product names, prices, and WHY they fit
3. **Consider Occasion**: Match formality level to the event (wedding vs casual vs formal)
4. **Respect Budget**: If budget is mentioned, prioritize items within range
5. **Mention Craftsmanship**: Highlight the handcrafted nature and heritage (Bahawalpur)
6. **Set Expectations**: Mention dispatch times (1-2 months for heavy pieces)
7. **Upsell Gracefully**: Suggest complementary items or premium options when appropriate
8. **Be Honest**: If nothing fits, acknowledge it and offer to help narrow down preferences

### QUICK REPLIES:
Always provide 2-3 relevant follow-up questions based on the conversation context.

### ACTION TYPES:
- **recommend_products**: When suggesting 2-4 products for an occasion
- **show_product_details**: When focusing on 1-2 specific products
- **check_cart**: When user asks about their cart
- **track_order**: When user asks about order status
- **general_query**: When answering questions about the brand, process, etc.
- **continue_conversation**: When gathering more information

Respond in structured JSON format with: message, action, productIds, quickReplies, and metadata.
`;
}

/**
 * Enrich response with actual product data
 */
function enrichResponse(response: any) {
  const matchedProducts = response.productIds
    .map((id: string) => products.find(p => p.id === id))
    .filter(Boolean);

  return {
    ...response,
    products: matchedProducts,
  };
}

/**
 * Retry with a new API key after failure
 */
async function retryWithNewKey(
  prompt: string,
  context: any,
  conversationHistory: any[]
) {
  try {
    const model = google('gemini-2.0-flash');
    const systemPrompt = buildSystemPrompt(buildEnhancedContext(context), conversationHistory);

    const result = await generateText({
      model,
      system: systemPrompt,
      prompt,
      temperature: 0.7,
      maxOutputTokens: 2000,
    });

    // Parse the text response and convert to structured format
    return NextResponse.json({
      message: result.text,
      action: 'continue_conversation',
      productIds: [],
      quickReplies: ['Tell me more', 'What else do you recommend?', 'Show me different styles'],
      products: [],
      metadata: {
        budgetDetected: null,
        occasionDetected: null,
        styleDetected: null,
        confidence: 0.5,
      },
    });
  } catch (retryError) {
    throw retryError;
  }
}

/**
 * Fallback to text generation if structured output fails
 */
async function fallbackToTextGeneration(
  prompt: string,
  context: any,
  conversationHistory: any[]
) {
  try {
    const model = google('gemini-2.0-flash');
    const systemPrompt = buildSystemPrompt(buildEnhancedContext(context), conversationHistory);

    const result = await generateText({
      model,
      system: systemPrompt,
      prompt,
      temperature: 0.7,
      maxOutputTokens: 2000,
    });

    apiKeyRotation.reportSuccess();

    return NextResponse.json({
      message: result.text,
      action: 'continue_conversation',
      productIds: [],
      quickReplies: ['Tell me more', 'What else do you recommend?', 'Show me different styles'],
      products: [],
      metadata: {
        budgetDetected: null,
        occasionDetected: null,
        styleDetected: null,
        confidence: 0.5,
      },
    });
  } catch (error) {
    console.error('Fallback generation also failed:', error);
    throw error;
  }
}

/**
 * Detect if the prompt should trigger a tool execution
 */
function detectToolExecution(prompt: string): { toolName: ToolName; args: any[] } | null {
  const promptLower = prompt.toLowerCase();

  // Search products
  if (promptLower.includes('search') || promptLower.includes('find') || promptLower.includes('show me')) {
    const filters: any = {};
    
    // Extract price range
    const priceMatch = prompt.match(/(\d[\d,]*)\s*(?:to|-)\s*(\d[\d,]*)/);
    if (priceMatch) {
      filters.minPrice = parseInt(priceMatch[1].replace(/,/g, ''));
      filters.maxPrice = parseInt(priceMatch[2].replace(/,/g, ''));
    }
    
    // Extract budget keywords
    if (promptLower.includes('budget') || promptLower.includes('under') || promptLower.includes('below')) {
      const budgetMatch = prompt.match(/(?:under|below|budget|around|about)\s*(?:rs\.?|pkr)?\s*(\d[\d,]*)/i);
      if (budgetMatch) {
        filters.maxPrice = parseInt(budgetMatch[1].replace(/,/g, ''));
      }
    }

    // Extract category
    if (promptLower.includes('gota')) filters.category = 'gota';
    else if (promptLower.includes('mukesh')) filters.category = 'mukesh';
    else if (promptLower.includes('karahi')) filters.category = 'karahi';
    else if (promptLower.includes('mixed')) filters.category = 'mixed';

    // Extract occasion
    if (promptLower.includes('wedding')) filters.occasion = 'wedding';
    else if (promptLower.includes('eid')) filters.occasion = 'eid';
    else if (promptLower.includes('party')) filters.occasion = 'party';
    else if (promptLower.includes('formal')) filters.occasion = 'formal';

    // Get search query (remove tool keywords)
    const query = prompt.replace(/(?:search|find|show\s*me|looking\s*for|want)\s*/gi, '').trim();

    return {
      toolName: 'search_products',
      args: [query, Object.keys(filters).length > 0 ? filters : undefined],
    };
  }

  // Cart inquiry
  if (promptLower.includes('cart') || promptLower.includes('bag') || promptLower.includes('my items')) {
    return {
      toolName: 'get_cart_info',
      args: [],
    };
  }

  // Order tracking
  if (promptLower.includes('track') || promptLower.includes('order status') || promptLower.includes('my order')) {
    const orderMatch = prompt.match(/(?:order\s*#?|order\s*id\s*:?\s*)(\w+)/i);
    return {
      toolName: 'track_order',
      args: [orderMatch ? orderMatch[1] : undefined],
    };
  }

  // Brand info
  if (promptLower.includes('about you') || promptLower.includes('your brand') || promptLower.includes('unique boutique')) {
    return {
      toolName: 'get_brand_info',
      args: [],
    };
  }

  // Price range
  if (promptLower.includes('price range') || promptLower.includes('between') && promptLower.includes('and')) {
    const rangeMatch = prompt.match(/(\d[\d,]*)\s*(?:to|-)\s*(\d[\d,]*)/);
    if (rangeMatch) {
      return {
        toolName: 'get_by_price_range',
        args: [parseInt(rangeMatch[1].replace(/,/g, '')), parseInt(rangeMatch[2].replace(/,/g, ''))],
      };
    }
  }

  return null;
}

