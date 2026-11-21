/**
 * Admin AI Trend Analysis Endpoint
 * Secured with Admin Key validation and Trend Analyst Agent
 */

import { NextRequest, NextResponse } from 'next/server';
import { runTrendAnalystAgent } from '@/agents/trendAnalyst';
import { rateLimiter } from '@/lib/security/rateLimiter';

export const maxDuration = 30;
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    // 1. Rate Limiting Check
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'admin-client';
    const rateCheck = rateLimiter.check(`admin_${clientIp}`, 10, 60 * 1000); // 10 requests per minute

    if (!rateCheck.allowed) {
      return NextResponse.json({ error: 'Too many analysis requests' }, { status: 429 });
    }

    // 2. Admin Security Authorization Check (fail-closed in production)
    const authHeader = request.headers.get('authorization');
    const secretHeader = request.headers.get('x-admin-secret');
    const expectedSecret = process.env.ADMIN_SECRET_KEY;
    const isAuthorized = Boolean(
      expectedSecret &&
        (secretHeader === expectedSecret || authHeader === `Bearer ${expectedSecret}`)
    );

    if (process.env.NODE_ENV === 'production' && !isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized admin access' }, { status: 401 });
    }

    // 3. Request Body Parsing
    const body = await request.json().catch(() => ({}));
    const { marketData } = body;

    const defaultMarketData = {
      mukesh: { luxury: "45,000 - 85,000", boutique: "25,000 - 50,000" },
      gota: { luxury: "35,000 - 65,000", boutique: "18,000 - 35,000" },
      trends_2026: [
        "Rose Gold Mukesh high demand for Barat",
        "Ganga Jamuna (Gold+Silver) Gota trending for Mehndi",
        "Tissue Silk base choice",
      ],
    };

    // 4. Agent Execution
    const report = await runTrendAnalystAgent(marketData || defaultMarketData);

    return NextResponse.json({
      success: true,
      report,
    });
  } catch (error: any) {
    console.error('Trend Analysis Error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { error: 'Failed to generate market analysis' },
      { status: 500 }
    );
  }
}
