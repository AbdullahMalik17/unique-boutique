/**
 * Personal Shopper Agent
 */

import { z } from 'zod';
import { modelRouter } from '@/ai/gateway/modelRouter';
import { sanitizeUserInput, sanitizeAIOutput } from '@/ai/guardrails/promptProtection';
import { aiTools } from '@/ai/tools';
import { products, Product } from '@/data/products';

export const ShopperResponseSchema = z.object({
  message: z.string().describe('Warm, conversational response in boutique consultant persona'),
  action: z.enum(['recommend_products', 'show_product_details', 'check_cart', 'track_order', 'general_query', 'continue_conversation']).describe('Action type'),
  productIds: z.array(z.string()).describe('List of relevant product IDs'),
  quickReplies: z.array(z.string()).describe('Follow-up questions or prompts'),
  metadata: z.object({
    budgetDetected: z.number().nullable(),
    occasionDetected: z.string().nullable(),
    styleDetected: z.string().nullable(),
    confidence: z.number().min(0).max(1),
  }),
});

export type ShopperResponse = z.infer<typeof ShopperResponseSchema> & {
  products?: Product[];
  metrics?: any;
};

export async function runPersonalShopper(
  rawPrompt: string,
  context: any = {},
  conversationHistory: any[] = []
): Promise<ShopperResponse> {
  // 1. Input Guardrails & Sanitization
  const validation = sanitizeUserInput(rawPrompt);
  if (!validation.safe) {
    return {
      message: "Assalam-o-Alaikum! I am your Unique Boutique shopping consultant. How may I assist you with our Gota, Mukesh, or Karahi collections today?",
      action: 'general_query',
      productIds: [],
      quickReplies: ['Show Barat dresses', 'Tell me about Gota work', 'Browse luxury pret'],
      products: [],
      metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 1.0 },
    };
  }

  const prompt = validation.sanitizedPrompt;

  // 2. Direct Tool Execution Check (Deterministic Tool Gateway)
  const toolResult = tryDirectToolExecution(prompt);
  if (toolResult) {
    return toolResult;
  }

  // 3. System Prompt Construction
  const systemPrompt = `You are the Lead AI Shopkeeper for Unique Boutique, a luxury Pakistani fashion house in Bahawalpur specializing in handcrafted Gota, Mukesh, and Karahi embroidery.

### YOUR RESPONSIBILITIES:
- Act as an expert boutique consultant with deep knowledge of traditional bridal & formal wear.
- Offer personalized outfit recommendations with clear reasoning (matching ceremony, fabric, budget, and work type).
- Highlight the heritage of Bahawalpur handcrafting.

### AVAILABLE PRODUCT CATALOG:
${JSON.stringify(
  products.filter(p => p.inStock).map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    fabric: p.fabric,
    category: p.category,
    occasion: p.occasion,
    workType: p.workType,
    description: p.description.slice(0, 120),
  })),
  null,
  2
)}

### CONTEXT:
${JSON.stringify(context || {})}
Recent Messages: ${JSON.stringify(conversationHistory.slice(-4))}

Always recommend actual product IDs from the catalog. Never invent prices or products.
Respond strictly according to the JSON schema.`;

  // 4. Model Routing & Structured Generation
  const result = await modelRouter.generateStructuredResponse<z.infer<typeof ShopperResponseSchema>>(
    'PersonalShopperAgent',
    prompt,
    ShopperResponseSchema,
    {
      systemPrompt,
      temperature: 0.7,
      maxTokens: 2000,
    }
  );

  const rawObj = result.object;
  const sanitizedMessage = sanitizeAIOutput(rawObj.message);

  // 5. Enrich with Real Product Inventory Data
  const matchedProducts = (rawObj.productIds || [])
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return {
    ...rawObj,
    message: sanitizedMessage,
    products: matchedProducts,
    metrics: result.metrics,
  };
}

/**
 * Deterministic tool invocation for direct queries
 */
function tryDirectToolExecution(prompt: string): ShopperResponse | null {
  const p = prompt.toLowerCase();

  // Search trigger
  if (p.includes('under') || p.includes('below') || p.includes('budget')) {
    const match = prompt.match(/(?:under|below|budget|rs\.?|pkr)\s*(\d[\d,]*)/i);
    if (match) {
      const maxPrice = parseInt(match[1].replace(/,/g, ''), 10);
      const res = aiTools.search_products.execute({ maxPrice });
      return {
        message: `I found ${res.data.length} handcrafted outfit(s) within your budget of PKR ${maxPrice.toLocaleString()}:`,
        action: 'recommend_products',
        productIds: res.data.map(item => item.id),
        quickReplies: ['Tell me more about the first outfit', 'Show higher budget options', 'Check delivery timelines'],
        products: res.data,
        metadata: { budgetDetected: maxPrice, occasionDetected: null, styleDetected: null, confidence: 0.95 },
      };
    }
  }

  // Cart trigger
  if (p.includes('cart') || p.includes('my bag') || p.includes('items in cart')) {
    return {
      message: "You can view your current cart and proceed to checkout at any time. Would you like me to recommend matching accessories or dupattas?",
      action: 'check_cart',
      productIds: [],
      quickReplies: ['Proceed to Checkout', 'Keep Shopping', 'Ask about custom fitting'],
      products: [],
      metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 1.0 },
    };
  }

  return null;
}
