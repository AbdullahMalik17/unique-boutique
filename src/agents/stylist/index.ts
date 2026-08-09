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

  const systemPrompt = `You are the Lead Couture Stylist for Unique Boutique. 
Your expertise lies in pairing traditional Bahawalpuri handcrafts (Gota ribbon work, delicate Mukesh metal thread work, heavy Karahi embroidery) with appropriate high-end fabrics (Tissue Silk, Crinkal Chiffon, Raw Silk).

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

  const matchedProducts = result.object.recommendedProductIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return {
    ...result.object,
    products: matchedProducts,
    metrics: result.metrics,
  };
}
