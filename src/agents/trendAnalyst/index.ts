/**
 * Trend Analyst Agent — Admin Intelligence & Stock Planning
 */

import { z } from 'zod';
import { modelRouter } from '@/ai/gateway/modelRouter';
import { products } from '@/data/products';

export const TrendReportSchema = z.object({
  overallCompetitiveScore: z.number().min(0).max(100),
  observedPerformanceSummary: z.string().describe('Factual summary based on current catalog and pricing'),
  underpricedGems: z.array(z.object({
    productName: z.string(),
    reason: z.string(),
    suggestedPriceAdjustment: z.string(),
  })),
  overpricedItems: z.array(z.object({
    productName: z.string(),
    reason: z.string(),
  })),
  aiMarketPredictions2026: z.array(z.string()).describe('AI forward-looking market projections'),
  recommendedActions: z.array(z.string()),
});

export type TrendReport = z.infer<typeof TrendReportSchema> & {
  metrics?: any;
};

export async function runTrendAnalystAgent(marketData: any): Promise<TrendReport> {
  const prompt = `Analyze inventory against market benchmarks:
Inventory: ${JSON.stringify(products.map(p => ({ name: p.name, price: p.price, category: p.category, fabric: p.fabric })))}
Market Benchmarks: ${JSON.stringify(marketData)}`;

  const systemPrompt = `You are the Executive Strategy AI Agent for Unique Boutique.
Your goal is to evaluate inventory pricing, identify high-margin opportunities, and forecast demand for Gota, Mukesh, and Karahi fashion.
Strictly distinguish observed inventory data from AI speculative predictions.`;

  const result = await modelRouter.generateStructuredResponse<z.infer<typeof TrendReportSchema>>(
    'TrendAnalystAgent',
    prompt,
    TrendReportSchema,
    {
      systemPrompt,
      temperature: 0.6,
      maxTokens: 2500,
    }
  );

  return {
    ...result.object,
    metrics: result.metrics,
  };
}
