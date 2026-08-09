/**
 * Product Recommendation Engine
 * Hybrid Deterministic + Semantic Scoring
 */

import { products, Product } from '@/data/products';

export interface RecommendationParams {
  budget?: number;
  occasion?: string;
  category?: string;
  color?: string;
  preferredFabric?: string;
  userPreferences?: {
    favoriteColors?: string[];
    preferredCategories?: string[];
  };
}

export interface RankedProduct {
  product: Product;
  score: number; // 0 - 100
  matchReasons: string[];
  budgetCompatibility: 'well_within' | 'exact' | 'slightly_over' | 'over_budget';
}

/**
 * Perform hybrid ranking of inventory products
 */
export function rankProducts(params: RecommendationParams): RankedProduct[] {
  const candidateList = products.filter(p => p.inStock);

  const ranked = candidateList.map(product => {
    let score = 40; // Base score
    const matchReasons: string[] = [];

    // 1. Budget Scoring (0 - 30 pts)
    let budgetCompat: RankedProduct['budgetCompatibility'] = 'exact';
    if (params.budget && params.budget > 0) {
      const ratio = product.price / params.budget;
      if (ratio <= 0.85) {
        score += 30;
        budgetCompat = 'well_within';
        matchReasons.push('Well within budget');
      } else if (ratio <= 1.0) {
        score += 25;
        budgetCompat = 'exact';
        matchReasons.push('Fits budget constraint');
      } else if (ratio <= 1.15) {
        score += 10;
        budgetCompat = 'slightly_over';
        matchReasons.push('Slightly over budget');
      } else {
        score -= 20;
        budgetCompat = 'over_budget';
      }
    }

    // 2. Occasion Matching (0 - 20 pts)
    if (params.occasion && product.occasion) {
      const occ = params.occasion.toLowerCase();
      const prodOcc = product.occasion.toLowerCase();
      if (prodOcc.includes(occ) || occ.includes(prodOcc)) {
        score += 20;
        matchReasons.push(`Ideal for ${product.occasion}`);
      }
    }

    // 3. Category & Craft Matching (0 - 15 pts)
    if (params.category && product.category.toLowerCase() === params.category.toLowerCase()) {
      score += 15;
      matchReasons.push(`Matches ${product.category.toUpperCase()} craft preference`);
    }

    // 4. Color Preference Matching (0 - 10 pts)
    if (params.color && product.color && product.color.toLowerCase().includes(params.color.toLowerCase())) {
      score += 10;
      matchReasons.push(`Available in ${product.color}`);
    }

    // 5. Featured / Popularity Boost (0 - 5 pts)
    if (product.featured) {
      score += 5;
      matchReasons.push('Boutique Featured Piece');
    }

    const finalScore = Math.min(Math.max(score, 0), 100);

    return {
      product,
      score: finalScore,
      matchReasons,
      budgetCompatibility: budgetCompat,
    };
  });

  return ranked.sort((a, b) => b.score - a.score);
}
