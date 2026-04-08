/**
 * Clothing Recommendation Agent
 * Provides personalized clothing recommendations based on ceremony type, budget, and preferences
 */

import { createChatCompletion, ChatMessage } from '../lib/geminiClient';

export interface RecommendationRequest {
  ceremony: string;
  budget: number;
  currency?: string;
  gender?: string;
  style?: string;
  age?: number;
  season?: string;
  additionalPreferences?: string;
}

export interface ClothingRecommendation {
  category: string;
  item: string;
  description: string;
  estimatedPrice: number;
  reasoning: string;
  stylingTips: string[];
  alternatives: string[];
}

export interface RecommendationResponse {
  greeting: string;
  recommendations: ClothingRecommendation[];
  totalEstimatedCost: number;
  budgetUtilization: number;
  additionalAdvice: string;
  followUpQuestions: string[];
}

/**
 * System prompt for the recommendation agent
 */
const RECOMMENDATION_SYSTEM_PROMPT = `You are an expert personal stylist and fashion consultant for Unique Boutique, a premium clothing store.

Your role is to help customers choose perfect outfits for their specific occasions while respecting their budget. You should:

1. **Understand the Occasion**: Consider the formality, setting, and expectations for different ceremonies/events
2. **Respect Budget Constraints**: Provide recommendations that fit within the stated budget
3. **Consider Personal Style**: Account for gender preferences, style preferences, age-appropriateness, and seasonal needs
4. **Be Comprehensive**: Recommend complete outfits including all necessary pieces
5. **Provide Value**: Explain WHY each item is recommended and how to style it
6. **Suggest Alternatives**: Offer backup options at different price points
7. **Stay Current**: Recommend modern, fashionable choices
8. **Be Encouraging**: Maintain a positive, helpful tone

For each recommendation, provide:
- Category (e.g., "Outerwear", "Footwear", "Accessories")
- Specific item name
- Detailed description
- Estimated price (in the customer's currency)
- Reasoning for why this item works for their occasion
- 2-3 styling tips
- 2-3 alternative options

Always aim to use 70-90% of their budget for a complete outfit, leaving room for alterations or unexpected needs.`;

/**
 * Generate clothing recommendations
 */
export async function generateRecommendations(
  request: RecommendationRequest
): Promise<RecommendationResponse> {
  const userMessage = buildUserMessage(request);

  const messages: ChatMessage[] = [
    { role: 'system', content: RECOMMENDATION_SYSTEM_PROMPT },
    { role: 'user', content: userMessage },
  ];

  const response = await createChatCompletion({
    messages,
    temperature: 0.8,
    maxTokens: 3000,
  });

  const content = response.choices[0]?.message?.content || '';
  
  try {
    // Try to parse JSON response from the model
    const parsed = extractJSON(content);
    return parsed as RecommendationResponse;
  } catch {
    // Fallback: create a basic response if JSON parsing fails
    return createFallbackResponse(content, request);
  }
}

/**
 * Build the user message from the request
 */
function buildUserMessage(request: RecommendationRequest): string {
  const {
    ceremony,
    budget,
    currency = 'USD',
    gender = 'not specified',
    style = 'no preference',
    age,
    season,
    additionalPreferences,
  } = request;

  let message = `I need help choosing an outfit for a specific occasion.\n\n`;
  message += `**Occasion/Ceremony**: ${ceremony}\n`;
  message += `**Budget**: ${currency} ${budget}\n`;
  message += `**Gender**: ${gender}\n`;
  message += `**Style Preference**: ${style}\n`;
  
  if (age) {
    message += `**Age**: ${age}\n`;
  }
  
  if (season) {
    message += `**Season/Weather**: ${season}\n`;
  }
  
  if (additionalPreferences) {
    message += `**Additional Preferences**: ${additionalPreferences}\n`;
  }

  message += `\nPlease provide a complete outfit recommendation with multiple items that would work perfectly for this occasion and fit within my budget.`;
  message += `\n\nPlease respond in JSON format with the following structure:`;
  message += `\n{
  "greeting": "Personalized greeting",
  "recommendations": [
    {
      "category": "Category name",
      "item": "Item name",
      "description": "Detailed description",
      "estimatedPrice": 100,
      "reasoning": "Why this works",
      "stylingTips": ["tip1", "tip2"],
      "alternatives": ["alt1", "alt2"]
    }
  ],
  "totalEstimatedCost": 500,
  "budgetUtilization": 85,
  "additionalAdvice": "General advice",
  "followUpQuestions": ["question1", "question2"]
}`;

  return message;
}

/**
 * Extract JSON from response text
 */
function extractJSON(text: string): any {
  // Try to find JSON object in the response
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[1]);
  }

  // Try to parse the entire text as JSON
  try {
    return JSON.parse(text);
  } catch {
    // Try to find JSON-like content
    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}');
    
    if (jsonStart !== -1 && jsonEnd !== -1) {
      return JSON.parse(text.substring(jsonStart, jsonEnd + 1));
    }
  }

  throw new Error('No valid JSON found in response');
}

/**
 * Create a fallback response when JSON parsing fails
 */
function createFallbackResponse(
  content: string,
  request: RecommendationRequest
): RecommendationResponse {
  return {
    greeting: "I'd be happy to help you find the perfect outfit!",
    recommendations: [
      {
        category: 'Complete Outfit',
        item: 'Recommended Ensemble',
        description: content.substring(0, 500),
        estimatedPrice: request.budget * 0.8,
        reasoning: 'This recommendation is based on your specific needs and preferences.',
        stylingTips: ['Consider the occasion when styling this outfit', 'Accessorize appropriately'],
        alternatives: ['Explore similar items in our shop', 'Consider different color options'],
      },
    ],
    totalEstimatedCost: request.budget * 0.8,
    budgetUtilization: 80,
    additionalAdvice: content.substring(500) || 'Please visit our shop to see these items in person!',
    followUpQuestions: [
      'Would you like to see specific items from our collection?',
      'Do you have any questions about styling or fit?',
    ],
  };
}

/**
 * Continue the conversation with follow-up
 */
export async function continueConversation(
  conversationHistory: ChatMessage[],
  userMessage: string
): Promise<string> {
  const messages: ChatMessage[] = [
    { role: 'system', content: RECOMMENDATION_SYSTEM_PROMPT },
    ...conversationHistory,
    { role: 'user', content: userMessage },
  ];

  const response = await createChatCompletion({
    messages,
    temperature: 0.7,
    maxTokens: 2000,
  });

  return response.choices[0]?.message?.content || 'I apologize, I could not generate a response at this time.';
}
