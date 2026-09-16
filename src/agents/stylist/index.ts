/**
 * AI Stylist Agent — Expert Fashion & Ceremony Consultant
 */

import { z } from 'zod';
import { modelRouter } from '@/ai/gateway/modelRouter';
import { products, Product } from '@/data/products';

export interface StylingRequest {
  ceremony: string;
  budget: number;
  currency?: string;
  fabricPreference?: string;
  colorPreference?: string;
  stylePreference?: string;
}

export const StylingRecommendationSchema = z.object({
  stylingAdvice: z.string().describe('Detailed styling advice explaining fabric, silhouette, and craft pairing'),
  ceremonyEtiquette: z.string().describe('Guidance on formality level for the specific ceremony'),
  recommendedProductIds: z.array(z.string()).describe('Top 2-3 matched product IDs'),
  stylingTips: z.array(z.string()).describe('2-3 practical tips on jewelry, dupatta drape, or footwear'),
});

export type StylingRecommendation = z.infer<typeof StylingRecommendationSchema> & {
  products: Product[];
  metrics?: any;
};

export async function runStylistAgent(req: StylingRequest): Promise<StylingRecommendation> {
  const prompt = `Styling request for ceremony: "${req.ceremony}", budget: ${req.currency || 'PKR'} ${req.budget}.
Fabric preference: ${req.fabricPreference || 'Any'}, Color preference: ${req.colorPreference || 'Any'}, Style: ${req.stylePreference || 'Traditional'}`;

  const systemPrompt = `You are the Lead Couture Stylist for Unique Boutique Digital Atelier (Bahawalpur, Pakistan).
Your expertise lies in pairing traditional Bahawalpuri handcrafts (pure Mukesh flattened badla wirework with Dana & Chhalla starlight points, scalloped Gota Patti durbar ribbons with kiran edging, heavy Karahi needlecraft with dabka and zardozi) with appropriate high-end fabrics (Pure 80g Crinkal Chiffon, Luminous Tissue Silk, Raw Silk).
Provide refined recommendations that explain fabric weight, ceremony formality (Barat, Walima, Mehndi, Festive Eid), bespoke Pantone dyeing, and styling advice.

### AVAILABLE INVENTORY:
${JSON.stringify(
  products.filter(p => p.inStock).map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    fabric: p.fabric,
    category: p.category,
    occasion: p.occasion,
    workType: p.workType,
  })),
  null,
  2
)}`;

  const result = await modelRouter.generateStructuredResponse<z.infer<typeof StylingRecommendationSchema>>(
    'StylistAgent',
    prompt,
    StylingRecommendationSchema,
    {
      systemPrompt,
      temperature: 0.7,
      maxTokens: 2000,
    }
  );

  const productIds = result.object.recommendedProductIds || (result.object as any)?.productIds || [];
  const matchedProducts = productIds
    .map((id: string) => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return {
    ...result.object,
    products: matchedProducts,
    metrics: result.metrics,
  };
}
