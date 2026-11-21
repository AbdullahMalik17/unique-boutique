import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin, isServiceRoleConfigured } from '@/lib/supabase';
import { notifyStoreOwnerOfOrder, OrderNotificationPayload } from '@/lib/notifications/whatsapp';
import { rateLimiter } from '@/lib/security/rateLimiter';

// Server-side in-memory cache for fallback order persistence
// Ensures orders can be tracked even if the external Supabase table is missing/initializing
const memoryOrderStore = new Map<string, any>();

// Handle POST: Saving new orders and dispatching automated WhatsApp store notification
export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'order-client';
    const rateCheck = rateLimiter.check(`order_post_${clientIp}`, 15, 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json({ error: 'Too many order submissions. Please wait a moment.' }, { status: 429 });
    }

    const order = await request.json().catch(() => null);

    if (!order || typeof order.id !== 'string' || !order.id.trim()) {
      return NextResponse.json({ error: 'Invalid order payload' }, { status: 400 });
    }

    // Always cache in memory store for instant fallback retrieval
    memoryOrderStore.set(order.id, {
      ...order,
      storedAt: new Date().toISOString(),
    });

    let supabaseSaved = false;
    let supabaseErrorDetails: string | null = null;

    // Attempt Supabase persistence using admin client (bypasses RLS if service role configured)
    const db = supabaseAdmin || supabase;
    if (db) {
      try {
        const orderPayload = {
          id: order.id,
          items: order.items,
          subtotal: order.subtotal,
          shipping: order.shipping,
          total: order.total,
          advance_amount: order.advanceAmount,
          balance_amount: order.balanceAmount,
          customer_details: order.customer,
          payment_method: order.paymentMethod,
          status: order.status || 'pending',
          created_at: order.createdAt || new Date().toISOString(),
        };

        const insertQuery = isServiceRoleConfigured
          ? db.from('orders').insert([orderPayload]).select()
          : db.from('orders').insert([orderPayload]);

        const { data, error } = await insertQuery;

        if (error) {
          console.warn('[Supabase Orders] Insert error (fallback storage active):', error.message);
          if (error.code === '42501' || error.message.toLowerCase().includes('row-level security')) {
            console.warn(
              '[Supabase Orders] RLS restriction detected on table "orders" (Code: 42501).\n' +
              'Action required: Ensure SUPABASE_SERVICE_ROLE_KEY is set in your environment (e.g. Vercel dashboard),\n' +
              'or run the following SQL policy in Supabase SQL Editor:\n' +
              'CREATE POLICY "Allow public insert" ON orders FOR INSERT TO anon, authenticated WITH CHECK (true);'
            );
          }
          supabaseErrorDetails = error.message;
        } else {
          supabaseSaved = true;
        }
      } catch (dbErr: any) {
        console.warn('[Supabase Orders] Connection error (fallback storage active):', dbErr.message);
        supabaseErrorDetails = dbErr.message;
      }
    }

    // Prepare notification payload
    const notificationPayload: OrderNotificationPayload = {
      orderId: order.id,
      customer: order.customer,
      items: (order.items || []).map((i: any) => ({
        name: i.product?.name || i.name || 'Handcrafted Ensemble',
        quantity: i.quantity || 1,
        price: i.product?.price || i.price || 0,
        fabric: i.product?.fabric || i.fabric,
        designNumber: i.product?.designNumber || i.designNumber,
      })),
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      advanceAmount: order.advanceAmount,
      balanceAmount: order.balanceAmount,
      paymentMethod: order.paymentMethod,
      paymentReference: order.paymentDetails?.transactionRef || order.paymentReference,
      createdAt: order.createdAt || new Date().toISOString(),
    };

    // Automated notification to store owner (+92 323 0723602)
    const notificationResult = await notifyStoreOwnerOfOrder(notificationPayload);

    return NextResponse.json({
      success: true,
      orderId: order.id,
      storage: supabaseSaved ? 'supabase' : 'memory_fallback',
      supabaseNotice: supabaseErrorDetails,
      notification: notificationResult,
    });
  } catch (error: any) {
    console.error('Order API error:', error);
    return NextResponse.json({ error: error.message || 'Failed to process order' }, { status: 500 });
  }
}

// Handle GET: Tracking order by ID
export async function GET(request: Request) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'order-track-client';
  const rateCheck = rateLimiter.check(`order_get_${clientIp}`, 30, 60 * 1000);
  if (!rateCheck.allowed) {
    return NextResponse.json({ error: 'Too many tracking requests. Please wait a moment.' }, { status: 429 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id')?.trim();

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }

  // 1. Try Supabase first if available
  const db = supabaseAdmin || supabase;
  if (db) {
    try {
      const { data, error } = await db
        .from('orders')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.warn('[Supabase Track] Query returned error:', error.message);
      }

      if (!error && data) {
        const formattedOrder = {
          ...data,
          advanceAmount: data.advance_amount,
          balanceAmount: data.balance_amount,
          customer: data.customer_details,
          paymentMethod: data.payment_method,
          createdAt: data.created_at,
        };
        return NextResponse.json(formattedOrder);
      }
    } catch (err: any) {
      console.warn('[Supabase Track] DB query exception, falling back to memory store:', err?.message || err);
    }
  }

  // 2. Fallback to memory store
  const cachedOrder = memoryOrderStore.get(id);
  if (cachedOrder) {
    return NextResponse.json(cachedOrder);
  }

  return NextResponse.json({ error: 'Order not found' }, { status: 404 });
}
