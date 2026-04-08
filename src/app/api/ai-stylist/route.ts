/**
 * AI Styling Assistant API Route
 * Handles clothing recommendations and product matching
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  generateRecommendations,
  continueConversation,
  RecommendationRequest,
} from '../../../agents/recommendationAgent';
import { matchProductsToRecommendations } from '../../../agents/productMatcher';
import { ChatMessage } from '../../../lib/geminiClient';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    switch (type) {
      case 'get_recommendations':
        return await handleRecommendations(data);
      
      case 'continue_conversation':
        return await handleContinueConversation(data);
      
      case 'match_products':
        return await handleProductMatching(data);
      
      default:
        return NextResponse.json(
          { error: 'Invalid request type' },
          { status: 400 }
        );
    }
  } catch (error: any) {
    console.error('AI Styling Assistant Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Handle clothing recommendations
 */
async function handleRecommendations(data: any) {
  const {
    ceremony,
    budget,
    currency,
    gender,
    style,
    age,
    season,
    additionalPreferences,
  } = data;

  // Validation
  if (!ceremony || !budget) {
    return NextResponse.json(
      { error: 'Ceremony and budget are required' },
      { status: 400 }
    );
  }

  if (budget <= 0) {
    return NextResponse.json(
      { error: 'Budget must be greater than 0' },
      { status: 400 }
    );
  }

  const request: RecommendationRequest = {
    ceremony,
    budget,
    currency: currency || 'PKR',
    gender,
    style,
    age,
    season,
    additionalPreferences,
  };

  const recommendations = await generateRecommendations(request);

  return NextResponse.json({
    success: true,
    data: recommendations,
  });
}

/**
 * Handle continuing the conversation
 */
async function handleContinueConversation(data: any) {
  const { conversationHistory, userMessage } = data;

  if (!conversationHistory || !userMessage) {
    return NextResponse.json(
      { error: 'Conversation history and user message are required' },
      { status: 400 }
    );
  }

  const response = await continueConversation(
    conversationHistory as ChatMessage[],
    userMessage
  );

  return NextResponse.json({
    success: true,
    data: { response },
  });
}

/**
 * Handle product matching
 */
async function handleProductMatching(data: any) {
  const { recommendations, budget, ceremony, preferences } = data;

  if (!recommendations || !budget || !ceremony) {
    return NextResponse.json(
      { error: 'Recommendations, budget, and ceremony are required' },
      { status: 400 }
    );
  }

  const matchedResults = await matchProductsToRecommendations(
    recommendations,
    budget,
    ceremony,
    preferences
  );

  return NextResponse.json({
    success: true,
    data: matchedResults,
  });
}
