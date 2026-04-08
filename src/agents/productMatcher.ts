/**
 * Product Matching Agent
 * Maps AI recommendations to actual products in the boutique inventory
 */

import { products, Product } from '../data/products';
import { createChatCompletion, ChatMessage } from '../lib/geminiClient';
import { ClothingRecommendation } from './recommendationAgent';

export interface ProductMatch {
  product: Product;
  matchScore: number; // 0-100
  matchReason: string;
  recommendedBy: string; // Which recommendation category this matches
}

export interface MatchedRecommendation {
  originalRecommendation: ClothingRecommendation;
  matchedProducts: ProductMatch[];
  bestMatch: ProductMatch | null;
  budgetFit: 'within' | 'slightly_over' | 'over';
  totalPrice: number;
}

/**
 * System prompt for product matching
 */
const PRODUCT_MATCH_SYSTEM_PROMPT = `You are the Lead Curator for Unique Boutique, specializing in matching AI-generated styling visions to our exclusive inventory of Bahawalpuri masterworks.

Your goal is to provide a "perfect match" that feels like it was custom-made for the customer's request.

### 🌟 Curation Principles:
1. **Precision Matching**: Align the style (Gota, Mukesh, etc.) and ceremony (Barat, Mehndi, etc.) with the highest accuracy.
2. **"Signature Pieces" First**: Prioritize "Featured" products in our inventory as they represent our highest quality "Boutique Picks."
3. **Heritage Alignment**: If the recommendation mentions "Silver Mukesh," look for products tagged with "Mukesh" and "Silver." If "Gold Gota" is requested, prioritize gold-accented Gota pieces.
4. **The Unique Boutique Promise**: Only recommend pieces that truly capture the handcrafted spirit of Bahawalpur. Use sensory Roman Urdu terms in your match reasoning (e.g., "This piece has an exquisite 'Shabnam' like shimmer...").
5. **Personalized Memory**: If the user has expressed color or fabric preferences, ensure they are reflected in your selections.

### 📊 Matching Criteria:
- **Match Score (0-100)**: 
  - 90-100: A "Masterpiece Match" (All criteria met + Featured)
  - 70-89: A "Strong Style Match" (Most criteria met)
  - 50-69: A "Good Foundation Match" (Right category, but maybe different craft)
- **Match Reason**: Write as if you are presenting the piece in person. Instead of "price matches," say "This Tissue Silk Mukesh suit fits your Barat budget perfectly while offering the luxury you desire."

You will receive:
- A clothing recommendation with category, description, and requirements
- Our current product inventory (including specific fabrics, colors, and work types)

Respond in JSON format with matched products, match scores, and detailed curation-style reasons.`;

/**
 * Match recommendations to actual products
 */
export async function matchProductsToRecommendations(
  recommendations: ClothingRecommendation[],
  budget: number,
  ceremony: string,
  preferences?: string
): Promise<MatchedRecommendation[]> {
  const matchedResults: MatchedRecommendation[] = [];

  for (const recommendation of recommendations) {
    // First, do a rule-based filtering
    const candidateProducts = filterCandidateProducts(
      recommendation,
      ceremony,
      budget
    );

    if (candidateProducts.length === 0) {
      // No direct matches, add the recommendation without product matches
      matchedResults.push({
        originalRecommendation: recommendation,
        matchedProducts: [],
        bestMatch: null,
        budgetFit: 'within',
        totalPrice: recommendation.estimatedPrice,
      });
      continue;
    }

    // Use AI to score and rank the matches
    const scoredProducts = await scoreProductMatches(
      candidateProducts,
      recommendation,
      ceremony,
      preferences
    );

    // Sort by match score
    scoredProducts.sort((a, b) => b.matchScore - a.matchScore);

    const bestMatch = scoredProducts[0] || null;
    const totalPrice = bestMatch?.product.price || recommendation.estimatedPrice;

    let budgetFit: 'within' | 'slightly_over' | 'over';
    if (totalPrice <= budget * 0.8) {
      budgetFit = 'within';
    } else if (totalPrice <= budget) {
      budgetFit = 'within';
    } else if (totalPrice <= budget * 1.1) {
      budgetFit = 'slightly_over';
    } else {
      budgetFit = 'over';
    }

    matchedResults.push({
      originalRecommendation: recommendation,
      matchedProducts: scoredProducts.slice(0, 3), // Top 3 matches
      bestMatch,
      budgetFit,
      totalPrice,
    });
  }

  return matchedResults;
}

/**
 * Filter products based on basic criteria
 */
function filterCandidateProducts(
  recommendation: ClothingRecommendation,
  ceremony: string,
  budget: number
): Product[] {
  return products.filter(product => {
    // Must be in stock
    if (!product.inStock) return false;

    // Budget check (allow 20% over for flexibility)
    if (product.price > budget * 1.2) return false;

    // Occasion match (fuzzy)
    const occasionMatch =
      product.occasion?.toLowerCase().includes(ceremony.toLowerCase()) ||
      ceremony.toLowerCase().includes(product.occasion?.toLowerCase() || '');

    // Category match
    const categoryMatch = recommendation.category
      .toLowerCase()
      .includes(product.category) ||
      product.category.includes(recommendation.category.toLowerCase());

    // Accept if either occasion or category matches
    return occasionMatch || categoryMatch;
  });
}

/**
 * Use AI to score product matches
 */
async function scoreProductMatches(
  candidateProducts: Product[],
  recommendation: ClothingRecommendation,
  ceremony: string,
  preferences?: string
): Promise<ProductMatch[]> {
  const userMessage = `Please evaluate how well each of these products matches the recommendation:

**Recommendation:**
- Category: ${recommendation.category}
- Item: ${recommendation.item}
- Description: ${recommendation.description}
- Occasion: ${ceremony}
${preferences ? `- Additional Preferences: ${preferences}` : ''}

**Candidate Products:**
${candidateProducts
  .map(
    (p, i) => `
Product ${i + 1}:
- Name: ${p.name}
- Category: ${p.category}
- Fabric: ${p.fabric}
- Price: PKR ${p.price.toLocaleString()}
- Occasion: ${p.occasion}
- Color: ${p.color}
- Description: ${p.description}
- Design Number: ${p.designNumber}
- Work Type: ${p.workType}
`
  )
  .join('\n')}

For each product, provide:
1. Match score (0-100)
2. Match reason
3. Why this product works for the recommendation

Respond in JSON format:
{
  "matches": [
    {
      "productIndex": 1,
      "matchScore": 85,
      "matchReason": "Excellent match because..."
    }
  ]
}`;

  const messages: ChatMessage[] = [
    { role: 'system', content: PRODUCT_MATCH_SYSTEM_PROMPT },
    { role: 'user', content: userMessage },
  ];

  try {
    const response = await createChatCompletion({
      messages,
      temperature: 0.5,
      maxTokens: 2000,
    });

    const content = response.choices[0]?.message?.content || '';
    const parsed = extractJSON(content);

    if (parsed.matches && Array.isArray(parsed.matches)) {
      return parsed.matches.map((match: any) => ({
        product: candidateProducts[match.productIndex - 1] || candidateProducts[0],
        matchScore: match.matchScore || 50,
        matchReason: match.matchReason || 'General match',
        recommendedBy: recommendation.item,
      }));
    }
  } catch (error) {
    console.warn('AI scoring failed, using rule-based matching:', error);
  }

  // Fallback: rule-based scoring
  return candidateProducts.map((product, index) => ({
    product,
    matchScore: calculateRuleBasedScore(product, recommendation, ceremony),
    matchReason: generateMatchReason(product, recommendation, ceremony),
    recommendedBy: recommendation.item,
  }));
}

/**
 * Rule-based scoring fallback
 */
function calculateRuleBasedScore(
  product: Product,
  recommendation: ClothingRecommendation,
  ceremony: string
): number {
  let score = 50; // Base score

  // Budget alignment (0-20 points)
  const budgetRatio = product.price / recommendation.estimatedPrice;
  if (budgetRatio >= 0.8 && budgetRatio <= 1.2) score += 20;
  else if (budgetRatio >= 0.6 && budgetRatio <= 1.4) score += 10;

  // Occasion match (0-15 points)
  if (product.occasion?.toLowerCase().includes(ceremony.toLowerCase())) {
    score += 15;
  }

  // Featured products get slight preference (0-5 points)
  if (product.featured) score += 5;

  // Stock status (already filtered, but premium for good stock)
  if (product.inStock) score += 10;

  return Math.min(score, 100);
}

/**
 * Generate match reason
 */
function generateMatchReason(
  product: Product,
  recommendation: ClothingRecommendation,
  ceremony: string
): string {
  const reasons: string[] = [];

  if (product.occasion?.toLowerCase().includes(ceremony.toLowerCase())) {
    reasons.push(`Perfect for ${ceremony}`);
  }

  if (product.price <= recommendation.estimatedPrice * 1.1) {
    reasons.push('Within budget range');
  }

  if (product.featured) {
    reasons.push('Featured product');
  }

  reasons.push(`${product.workType} on ${product.fabric}`);

  return reasons.join('. ') || 'Good general match';
}

/**
 * Extract JSON from response
 */
function extractJSON(text: string): any {
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[1]);
  }

  try {
    return JSON.parse(text);
  } catch {
    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}');
    
    if (jsonStart !== -1 && jsonEnd !== -1) {
      return JSON.parse(text.substring(jsonStart, jsonEnd + 1));
    }
  }

  throw new Error('No valid JSON found in response');
}

/**
 * Get complete outfit recommendation with product matches
 */
export async function getCompleteOutfitRecommendation(
  matchedRecommendations: MatchedRecommendation[]
): Promise<{
  products: Product[];
  totalPrice: number;
  savings: number;
  message: string;
}> {
  const selectedProducts: Product[] = [];
  let totalPrice = 0;

  for (const matched of matchedRecommendations) {
    if (matched.bestMatch) {
      selectedProducts.push(matched.bestMatch.product);
      totalPrice += matched.bestMatch.product.price;
    }
  }

  return {
    products: selectedProducts,
    totalPrice,
    savings: 0, // Calculate based on original estimates if needed
    message: `Complete outfit with ${selectedProducts.length} pieces matched to your needs`,
  };
}
