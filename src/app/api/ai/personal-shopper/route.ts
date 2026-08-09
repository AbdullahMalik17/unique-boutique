/**
 * AI Personal Shopper API Endpoint
 * Multi-Agent Architecture, Multi-Model Gateway, Tool Execution & Security Throttling
 */

import { NextRequest, NextResponse } from 'next/server';
import { runPersonalShopper } from '@/agents/personalShopper';
import { rateLimiter } from '@/lib/security/rateLimiter';

export async function POST(request: NextRequest) {
  try {
    // 1. Rate Limiting Check
    const clientIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'anonymous-client';
    const rateCheck = rateLimiter.check(clientIp, 30, 60 * 1000); // 30 requests per minute

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded. Please wait a moment before asking again.',
          message: 'I am receiving many inquiries right now! Please try again in a few seconds.',
          action: 'general_query',
          productIds: [],
          quickReplies: ['Browse all products', 'What collections do you have?'],
          products: [],
          metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 0 },
        },
        { status: 429 }
      );
    }

    // 2. Request Body Parsing
    const body = await request.json().catch(() => ({}));
    const { prompt, context = {}, conversationHistory = [] } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // 3. Agent Execution
    const response = await runPersonalShopper(prompt, context, conversationHistory);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Personal Shopper Endpoint Error:', error);

    return NextResponse.json(
      {
        message: "Assalam-o-Alaikum! I'm here to assist, but I had a minor delay connecting to our studio catalog. Feel free to ask again or browse our collections.",
        action: 'general_query',
        productIds: [],
        quickReplies: ['Browse Gota suits', 'Browse Mukesh collection', 'View all products'],
        products: [],
        metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 0 },
      },
      { status: 500 }
    );
  }
}
