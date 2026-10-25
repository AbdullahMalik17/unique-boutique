/**
 * Personal Shopper Agent
 * Grounded luxury atelier styling & product matching consultant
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

  // 2. Direct Tool Execution Check (Deterministic Tool Gateway with robust regex parsing)
  const toolResult = tryDirectToolExecution(prompt);
  if (toolResult) {
    return toolResult;
  }

  // 3. System Prompt Construction
  const systemPrompt = `You are the Lead Digital Atelier Stylist & Master Shopkeeper for Unique Boutique (Bahawalpur, Pakistan).
We are a world-class luxury atelier creating high-end handcrafted bridal and formal wear (PKR 35,000 to PKR 60,000+).

### YOUR CORE CRAFT EXPERTISE:
1. MUKESH WIREWORK: Pure flattened gold/silver thread hand-twisted into delicate Dana (starlight dots) and Chhalla (ring) motifs on pure 80g chiffon or tissue silk.
2. GOTA PATTI: Princely royal durbar ribbon applique, hand-folded into scalloped petal borders and finished with gold kiran piping.
3. FINE KARAHI & ZARDOZI: Raised three-dimensional metallic needlework using dabka, kora, and semi-precious embellishments for Barat and Walima ensembles.
4. BESPOKE DYEING: Artisanal vat dyeing in Bahawalpur in any custom Pantone swatch (Royal Crimson, Durbar Emerald, Champagne Gold, Dusty Rose, Obsidian Midnight, Terracotta).

### CONVERSATIONAL DIRECTIVES:
- Warm, knowledgeable, and editorial luxury tone ("Assalam-o-Alaikum!").
- Help the client find the ideal piece matching their specific ceremony (Barat, Walima, Mehndi, Festive Eid, Diaspora Gala), budget range, and preferred fabric foundation.
- When clients specify a budget like "under 60k PKR" or "below 50,000", interpret 'k' as thousands of PKR (60k = 60,000 PKR).
- When clients ask about custom sizing, bespoke colors, or international shipping, invite them to consult directly with our Bahawalpur Master Craftsman via our VIP WhatsApp Concierge (+92 323 0723602).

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
 * Parse budget amounts supporting 'k', 'lakh', commas, etc.
 */
function parseBudgetFromPrompt(text: string): number | null {
  // e.g. "60k", "60 k", "25k"
  const kMatch = text.match(/(?:under|below|budget|rs\.?|pkr)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
  if (kMatch) {
    return Math.round(parseFloat(kMatch[1]) * 1000);
  }
  // e.g. "1.5 lakh", "1 lakh", "2 lac"
  const lakhMatch = text.match(/(?:under|below|budget|rs\.?|pkr)?\s*(\d+(?:\.\d+)?)\s*(?:lakh|lac)\b/i);
  if (lakhMatch) {
    return Math.round(parseFloat(lakhMatch[1]) * 100000);
  }
  // e.g. "60,000", "25000"
  const directMatch = text.match(/(?:under|below|budget|rs\.?|pkr)\s*(\d[\d,]*)/i);
  if (directMatch) {
    const num = parseInt(directMatch[1].replace(/,/g, ''), 10);
    if (num > 0) return num;
  }
  return null;
}

/**
 * Deterministic tool invocation for direct queries
 */
function tryDirectToolExecution(prompt: string): ShopperResponse | null {
  const p = prompt.toLowerCase();

  // 1. International / Diaspora Shipping & Delivery Timeline Queries
  if (
    p.includes('delivery') ||
    p.includes('shipping') ||
    p.includes('timeline') ||
    p.includes('diaspora') ||
    p.includes('uk ') ||
    p.includes('usa') ||
    p.includes('uae') ||
    p.includes('dubai') ||
    p.includes('london') ||
    p.includes('international') ||
    p.includes('dhl')
  ) {
    const featuredBridal = products.filter(item => item.inStock && item.featured).slice(0, 2);
    return {
      message:
        'Assalam-o-Alaikum! For our UK, USA, UAE, and Canada diaspora patrons, we ship globally via tracked DHL Express & FedEx International Priority (5–7 business days transit with full insurance). Ready-to-ship pieces dispatch within 3–5 days, while bespoke hand-embroidered Gota (3–4 weeks) and heavy Mukesh bridal ensembles (6–8 weeks) are crafted to order in Bahawalpur. Have an urgent ceremony date? Our Master Tailor can prioritize rush bridal commissions via WhatsApp (+92 323 0723602).',
      action: 'general_query',
      productIds: featuredBridal.map(item => item.id),
      quickReplies: [
        'Show Bridal Barat outfits',
        'Show Walima Tissue Silk suits',
        'Ask about custom measurements',
        'Connect on WhatsApp (+92 323 0723602)',
      ],
      products: featuredBridal,
      metadata: {
        budgetDetected: null,
        occasionDetected: 'Wedding',
        styleDetected: null,
        confidence: 0.98,
      },
    };
  }

  // 2. Custom Measurements & Sizing Queries
  if (
    p.includes('measurement') ||
    p.includes('sizing') ||
    p.includes('size') ||
    p.includes('stitch') ||
    p.includes('fitting') ||
    p.includes('tailor')
  ) {
    return {
      message:
        'Every Unique Boutique ensemble can be ordered in three ways: (1) Unstitched 3-Piece Fabric Set, (2) Standard Stitched Sizes (XS 34" to XL 44"), or (3) Bespoke Made-to-Measure Tailoring. For custom bridal sizing, our Bahawalpur Master Tailor conducts a 1-on-1 measurement verification on WhatsApp (+92 323 0723602) covering bust, waist, hips, shoulder width, shirt length, and sleeve drape.',
      action: 'general_query',
      productIds: [],
      quickReplies: [
        'Can I customize the color?',
        'What fabrics are available?',
        'Browse Bridal Collection',
        'Connect on WhatsApp (+92 323 0723602)',
      ],
      products: [],
      metadata: {
        budgetDetected: null,
        occasionDetected: null,
        styleDetected: null,
        confidence: 0.98,
      },
    };
  }

  // 3. Custom Color Dyeing & Pantone Swatch Queries
  if (
    p.includes('color') ||
    p.includes('colour') ||
    p.includes('dye') ||
    p.includes('pantone') ||
    p.includes('shade') ||
    p.includes('swatch')
  ) {
    const colorMatched = products.filter(item => item.inStock).slice(0, 2);
    return {
      message:
        'Yes! We dye every base fabric in small artisanal vats in Bahawalpur. You can select from our Royal Court palette—Imperial Gold, Bahawalpur Crimson, Durbar Emerald, Dusty Rose, Terracotta Rust, Obsidian Midnight, or Alabaster Ivory—or share any custom Pantone code or reference photo. Our master dyers share physical swatch strike-offs on WhatsApp before needlework begins.',
      action: 'recommend_products',
      productIds: colorMatched.map(item => item.id),
      quickReplies: [
        'Walima Peshwas with Custom Colorway',
        'Ask about custom measurements',
        'Show Gota Artistry',
        'Connect on WhatsApp (+92 323 0723602)',
      ],
      products: colorMatched,
      metadata: {
        budgetDetected: null,
        occasionDetected: null,
        styleDetected: null,
        confidence: 0.96,
      },
    };
  }

  // 4. Fabric Foundation Inquiries
  if (p.includes('what fabric') || p.includes('which fabric') || p.includes('fabrics are available')) {
    const silkAndChiffon = products.filter(item => item.inStock).slice(0, 3);
    return {
      message:
        'We craft exclusively on four pure, heirloom-grade foundations engineered to support heavy metallic embroidery without sagging: (1) Pure 80g Crinkal Chiffon for fluid drape, (2) Lame Metallic Tissue Silk for luminous Walima & Bridal sheen, (3) Pure Kathan Raw Silk for structured regal silhouettes, and (4) Lavish Gaggi Silk for festive heritage wear.',
      action: 'recommend_products',
      productIds: silkAndChiffon.map(item => item.id),
      quickReplies: [
        'Silver Mukesh on Tissue Silk',
        'Browse Gota Collection',
        'Browse Karahi Collection',
        'Connect on WhatsApp (+92 323 0723602)',
      ],
      products: silkAndChiffon,
      metadata: {
        budgetDetected: null,
        occasionDetected: null,
        styleDetected: null,
        confidence: 0.96,
      },
    };
  }

  // 5. "Luxury on a Budget" or Affordable Luxury Chip
  const maxPrice =
    parseBudgetFromPrompt(prompt) ??
    (p.includes('luxury on a budget') || p.includes('affordable') || p.includes('budget friendly')
      ? 40000
      : null);

  if (maxPrice !== null) {
    let category: 'gota' | 'mukesh' | 'karahi' | undefined;
    if (p.includes('gota')) category = 'gota';
    else if (p.includes('mukesh') || p.includes('badla')) category = 'mukesh';
    else if (p.includes('karahi') || p.includes('zardozi')) category = 'karahi';

    let occasion: string | undefined;
    if (p.includes('barat')) occasion = 'Barat';
    else if (p.includes('walima')) occasion = 'Walima';
    else if (p.includes('mehndi') || p.includes('mayun')) occasion = 'Mehndi';
    else if (p.includes('eid')) occasion = 'Eid';
    else if (p.includes('wedding') || p.includes('bridal') || p.includes('shadi')) occasion = 'Wedding';

    const res = aiTools.search_products.execute({ maxPrice, category, occasion });
    const fallbackPool = res.data.length > 0 ? res.data : aiTools.search_products.execute({ maxPrice }).data;
    const finalProducts = fallbackPool.slice(0, 3);

    const occasionDesc = occasion ? `for your ${occasion} ceremony` : 'from our Bahawalpur atelier';
    const categoryDesc = category ? `${category.toUpperCase()} work` : 'handcrafted';

    return {
      message: `Assalam-o-Alaikum! I have curated the top ${finalProducts.length} ${categoryDesc} ensemble(s) ${occasionDesc} within PKR ${maxPrice.toLocaleString()}. Each piece is 100% hand-stitched in Bahawalpur and can be customized to your exact size and preferred shade:`,
      action: 'recommend_products',
      productIds: finalProducts.map(item => item.id),
      quickReplies: [
        'Ask about custom measurements',
        'Can I customize the color?',
        'UK Diaspora Wedding Delivery Timeline',
        'Connect on WhatsApp (+92 323 0723602)',
      ],
      products: finalProducts,
      metadata: {
        budgetDetected: maxPrice,
        occasionDetected: occasion || null,
        styleDetected: category || null,
        confidence: 0.95,
      },
    };
  }

  // 6. Cart trigger
  if (p.includes('cart') || p.includes('my bag') || p.includes('items in cart')) {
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

  return null;
}
