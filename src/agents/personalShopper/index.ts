/**
 * Personal Shopper Agent
 * Grounded luxury atelier styling & product matching consultant
 */

import { z } from 'zod';
import { modelRouter } from '@/ai/gateway/modelRouter';
import { sanitizeUserInput, sanitizeAIOutput } from '@/ai/guardrails/promptProtection';
import { products, Product } from '@/data/products';
import { SITE_URL } from '@/lib/site';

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

  // 2. Direct Tool Execution Check (narrowed strictly to explicit utility commands)
  const toolResult = tryDirectToolExecution(prompt);
  if (toolResult) {
    return toolResult;
  }

  // 3. System Prompt Construction
  const systemPrompt = `You are the Lead Digital Atelier Stylist & Master Shopkeeper for Unique Boutique (Bahawalpur, Pakistan — ${SITE_URL}).
We are a Bahawalpur atelier offering handcrafted bridal and formal wear. Use only the product catalog below for product details and prices.

### YOUR CORE CRAFT EXPERTISE:
1. MUKESH WIREWORK: Pure flattened gold/silver thread hand-twisted into delicate Dana (starlight dots) and Chhalla (ring) motifs on pure 80g crinkal chiffon or tissue silk.
2. GOTA PATTI: Princely royal durbar ribbon applique, hand-folded into scalloped petal borders and finished with gold kiran piping.
3. FINE KARAHI & ZARDOZI: Raised three-dimensional metallic needlework using dabka, kora, and mirror jaal embellishments for Barat and Walima ensembles.
4. BESPOKE DYEING: Small-vat artisanal dyeing in Bahawalpur in any custom Pantone swatch (Imperial Gold, Bahawalpur Crimson, Durbar Emerald, Dusty Rose, Terracotta Rust, Obsidian Midnight, Alabaster Ivory); physical swatch strike-offs are shared on WhatsApp before needlework begins.

### ATELIER POLICIES (USE WHEN RELEVANT):
- SIZING: Options vary by product. The configurator offers unstitched, standard stitched, and bespoke measurement requests; direct customers to WhatsApp for confirmation (+92 323 0723602).
- SHIPPING & TIMELINES: Nationwide Pakistan delivery and tracked DHL Express / FedEx international options are available. The website describes typical 5–7 business-day transit to the UK and USA after artisan dispatch; preparation times vary by product. Never promise an unlisted dispatch date, delivery time, or rush service.
- PRICING: Quote only the exact PKR price from the matching in-stock catalog entry. Do not invent ranges, exchange conversions, discounts, or shipping/tax totals.
- FABRICS: Describe only the fabrics listed on each product or explicitly shown in the configurator.

### CONVERSATIONAL DIRECTIVES:
- Warm, knowledgeable, editorial luxury tone ("Assalam-o-Alaikum!").
- Answer the client's exact question thoughtfully—whether it combines ceremony, color palette, sizing, delivery timeline, or budget—and recommend 1–3 real catalog product IDs when relevant.
- When clients specify a budget like "under 60k PKR" or "below 50,000", interpret 'k' as thousands of PKR (60k = 60,000 PKR) and respect that ceiling.
- Invite bespoke measurement, custom Pantone dyeing, or urgent bridal timeline requests to our VIP WhatsApp Concierge (+92 323 0723602).

### AVAILABLE PRODUCT CATALOG:
${JSON.stringify(
  products.filter(p => p.inStock).map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    fabric: p.fabric,
    category: p.category,
    color: p.color,
    occasion: p.occasion,
    workType: p.workType,
    dispatchTime: p.dispatchTime,
    description: p.description.slice(0, 140),
  })),
  null,
  2
)}

### CONTEXT:
${JSON.stringify(context || {})}
Recent Messages: ${JSON.stringify(conversationHistory.slice(-4))}

Always recommend actual product IDs from the catalog above. Never invent prices or products.
Respond strictly as a JSON object with this exact shape:
{
  "message": "Warm, specific styling advice answering the client's exact question",
  "action": "recommend_products" | "show_product_details" | "check_cart" | "track_order" | "general_query" | "continue_conversation",
  "productIds": ["1", "7"],
  "quickReplies": ["Follow-up suggestion 1", "Follow-up suggestion 2", "Connect on WhatsApp (+92 323 0723602)"],
  "metadata": {
    "budgetDetected": 60000,
    "occasionDetected": "Barat",
    "styleDetected": "mukesh",
    "confidence": 0.95
  }
}`;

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
  const rawMessage =
    (rawObj as any)?.message ||
    (rawObj as any)?.stylingAdvice ||
    'Assalam-o-Alaikum! Welcome to Unique Boutique. How can I assist your couture journey today?';
  const sanitizedMessage = sanitizeAIOutput(rawMessage);

  const rawProductIds: string[] = Array.isArray((rawObj as any)?.productIds)
    ? (rawObj as any).productIds
    : Array.isArray((rawObj as any)?.recommendedProductIds)
    ? (rawObj as any).recommendedProductIds
    : [];

  // 5. Enrich with Real Product Inventory Data
  let matchedProducts = rawProductIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  // If no products matched directly from IDs, ensure top in-stock products are available for recommendations
  if (matchedProducts.length === 0 && (rawObj as any)?.action === 'recommend_products') {
    matchedProducts = products.filter(p => p.inStock).slice(0, 3);
  }

  const finalQuickReplies: string[] =
    Array.isArray((rawObj as any)?.quickReplies) && (rawObj as any).quickReplies.length > 0
      ? (rawObj as any).quickReplies
      : [
          'Browse Gota collection',
          'Browse Mukesh collection',
          'Connect on WhatsApp (+92 323 0723602)',
        ];

  return {
    message: sanitizedMessage,
    action: (rawObj as any)?.action || 'recommend_products',
    productIds: matchedProducts.map(p => p.id),
    quickReplies: finalQuickReplies,
    metadata: {
      budgetDetected: (rawObj as any)?.metadata?.budgetDetected ?? null,
      occasionDetected: (rawObj as any)?.metadata?.occasionDetected ?? null,
      styleDetected: (rawObj as any)?.metadata?.styleDetected ?? null,
      confidence: (rawObj as any)?.metadata?.confidence ?? 0.9,
    },
    products: matchedProducts,
    metrics: result.metrics,
  };
}

/**
 * Narrow deterministic utility shortcut ONLY for explicit bag/cart or order-tracking
 * commands. All conversational styling, color, sizing, fabric, budget, and delivery
 * questions flow to the live LLM grounded in src/data/products.ts.
 */
function tryDirectToolExecution(prompt: string): ShopperResponse | null {
  const p = prompt.trim().toLowerCase();

  // Only intercept short, unambiguous cart/bag commands (not styling queries)
  if (/^(check |view |open |show )?(my )?(cart|shopping bag|atelier bag|items in cart)\??$/i.test(p)) {
    return {
      message:
        'You can open your Atelier Bag from the top-right header at any time to complete instant on-site checkout (COD, JazzCash, Easypaisa, or Card) or launch a 1-Click VIP WhatsApp order. Would you like me to recommend a matching heirloom dupatta or ensemble?',
      action: 'check_cart',
      productIds: [],
      quickReplies: ['Show Heirloom Dupattas', 'Browse Gota Collection', 'Ask about custom fitting'],
      products: [],
      metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 1.0 },
    };
  }

  // Only intercept explicit order tracking commands
  if (/^(track |check )?(my )?order( status)?\??$/i.test(p)) {
    return {
      message:
        'You can track your handcrafted ensemble in real time on our Order Tracking page (/orders/track) using your Order ID, or message our Bahawalpur studio directly on WhatsApp (+92 323 0723602) for a live craft progress photo.',
      action: 'track_order',
      productIds: [],
      quickReplies: ['Connect on WhatsApp (+92 323 0723602)', 'Browse Bridal Collection'],
      products: [],
      metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 1.0 },
    };
  }

  return null;
}
