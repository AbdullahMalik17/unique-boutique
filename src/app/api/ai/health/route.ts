import { NextRequest, NextResponse } from 'next/server';
import { modelRouter } from '@/ai/gateway/modelRouter';
import { rateLimiter } from '@/lib/security/rateLimiter';

export const maxDuration = 15;
export const dynamic = 'force-dynamic';

/**
 * Lightweight AI Provider Health Endpoint
 * Reports which providers are configured (boolean only, zero secrets)
 * and performs a fast live connectivity ping.
 */
export async function GET(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'health-client';
  const rateCheck = rateLimiter.check(`ai_health_${clientIp}`, 20, 60 * 1000);

  if (!rateCheck.allowed) {
    return NextResponse.json(
      { status: 'rate_limited', error: 'Too many health checks. Try again shortly.' },
      { status: 429 }
    );
  }

  const report = await modelRouter.checkHealth();
  return NextResponse.json(report, {
    status: report.status === 'ok' ? 200 : 503,
    headers: { 'Cache-Control': 'no-store' },
  });
}
