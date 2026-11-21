/**
 * AI Personal Shopper API Endpoint
 * Multi-Agent Architecture, Multi-Model Gateway, Tool Execution & Security Throttling
 */

import { NextRequest, NextResponse } from 'next/server';
import { runPersonalShopper } from '@/agents/personalShopper';
import { rateLimiter } from '@/lib/security/rateLimiter';
import { products } from '@/data/products';

export const maxDuration = 30;
export const dynamic = 'force-dynamic';

const MAX_PROMPT_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 12;

export async function POST(request: NextRequest) {
  try {
    // 1. Rate Limiting Check
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'anonymous-client';
    const rateCheck = rateLimiter.check(clientIp, 40, 60 * 1000); // 40 requests per minute

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          message:
            'I am currently consulting with multiple atelier clients! Please allow me a brief moment and ask again, or contact our WhatsApp concierge directly at +92 323 0723602.',
          action: 'general_query',
          productIds: [],
          quickReplies: ['Browse all products', 'Connect on WhatsApp (+92 323 0723602)'],
          products: [],
          metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 0 },
        },
        { status: 429 }
      );
    }

    // 2. Request Body Parsing & Input Validation
    const body = await request.json().catch(() => ({}));
    const rawPrompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
    const context = body?.context && typeof body.context === 'object' ? body.context : {};
    const conversationHistory = Array.isArray(body?.conversationHistory)
      ? body.conversationHistory
          .slice(-MAX_HISTORY_ITEMS)
          .filter(
            (m: any) =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.content === 'string'
          )
          .map((m: any) => ({
            role: m.role,
            content: m.content.slice(0, MAX_PROMPT_LENGTH),
          }))
      : [];

    if (!rawPrompt) {
      return NextResponse.json({
        message: 'Assalam-o-Alaikum! Welcome to Unique Boutique. How may I assist your couture exploration today?',
        action: 'general_query',
        productIds: [],
        quickReplies: ['Browse Gota collection', 'Browse Mukesh collection', 'Wedding collection'],
        products: [],
        metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 1 },
      });
    }

    const prompt = rawPrompt.slice(0, MAX_PROMPT_LENGTH);

    // 3. Agent Execution with multi-model routing
    const response = await runPersonalShopper(prompt, context, conversationHistory);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Personal Shopper Endpoint Error:', error);

    // Grounded Fallback if unexpected error occurs
    const defaultCatalog = products.filter((p) => p.inStock).slice(0, 3);

    return NextResponse.json({
      message:
        "Assalam-o-Alaikum! Our live AI styling connection had a brief synchronization delay with the studio. I have selected these signature handcrafted pieces from our Bahawalpur catalog. For instant 1-on-1 concierge assistance, our Master Craftsman is available on WhatsApp at +92 323 0723602.",
      action: 'recommend_products',
      productIds: defaultCatalog.map((p) => p.id),
      quickReplies: [
        'Connect on WhatsApp (+92 323 0723602)',
        'Browse Gota collection',
        'Browse Mukesh collection',
      ],
      products: defaultCatalog,
      metadata: { budgetDetected: null, occasionDetected: null, styleDetected: null, confidence: 0.7 },
    });
  }
}
