/**
 * AI Stylist Assistant API Endpoint
 */

import { NextRequest, NextResponse } from 'next/server';
import { runStylistAgent } from '@/agents/stylist';
import { rankProducts } from '@/agents/recommendation/engine';
import { rateLimiter } from '@/lib/security/rateLimiter';

export const maxDuration = 30;
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'stylist-client';
    const rateCheck = rateLimiter.check(`stylist_${clientIp}`, 20, 60 * 1000);

    if (!rateCheck.allowed) {
      return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
    }

    const body = await request.json().catch(() => ({}));
    const { type, data } = body;

    switch (type) {
      case 'get_recommendations': {
        if (!data?.ceremony || !data?.budget) {
          return NextResponse.json({ error: 'Ceremony and budget are required' }, { status: 400 });
        }
        const recommendation = await runStylistAgent({
          ceremony: data.ceremony,
          budget: Number(data.budget),
          currency: data.currency || 'PKR',
          fabricPreference: data.fabricPreference,
          colorPreference: data.colorPreference,
          stylePreference: data.stylePreference,
        });
        return NextResponse.json({ success: true, data: recommendation });
      }

      case 'match_products': {
        const ranked = rankProducts({
          budget: Number(data?.budget || 0),
          occasion: data?.ceremony,
          category: data?.category,
          color: data?.color,
        });
        return NextResponse.json({ success: true, data: ranked.slice(0, 5) });
      }

      default:
        return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('AI Stylist Error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { error: 'Unable to process styling request right now. Please try again.' },
      { status: 500 }
    );
  }
}
