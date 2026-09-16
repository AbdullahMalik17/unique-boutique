import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { notifyStoreOwnerOfOrder, OrderNotificationPayload } from '@/lib/notifications/whatsapp';

// Server-side in-memory cache for fallback order persistence
// Ensures orders can be tracked even if the external Supabase table is missing/initializing
const memoryOrderStore = new Map<string, any>();

// Handle POST: Saving new orders and dispatching automated WhatsApp store notification
export async function POST(request: Request) {
  try {
    const order = await request.json();

    if (!order || !order.id) {
      return NextResponse.json({ error: 'Invalid order payload' }, { status: 400 });
    }

    // Always cache in memory store for instant fallback retrieval
    memoryOrderStore.set(order.id, {
      ...order,
      storedAt: new Date().toISOString(),
    });

    let supabaseSaved = false;
    let supabaseErrorDetails: string | null = null;

    // Attempt Supabase persistence if client is available
    const db = supabaseAdmin || supabase;
    if (db) {
      try {
        const { data, error } = await db
          .from('orders')
          .insert([
            {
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
            },
          ])
          .select();

        if (error) {
          console.warn('[Supabase] Insert error (fallback storage active):', error.message);
          supabaseErrorDetails = error.message;
        } else {
          supabaseSaved = true;
        }
      } catch (dbErr: any) {
        console.warn('[Supabase] Connection error (fallback storage active):', dbErr.message);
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
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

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
    } catch (err) {
      console.warn('[Supabase Track] DB query failed, falling back to memory store.');
    }
  }

  // 2. Fallback to memory store
  const cachedOrder = memoryOrderStore.get(id);
  if (cachedOrder) {
    return NextResponse.json(cachedOrder);
  }

  return NextResponse.json({ error: 'Order not found' }, { status: 404 });
}
