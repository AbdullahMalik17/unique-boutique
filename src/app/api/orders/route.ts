import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Handle POST: Saving new orders
export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }

  try {
    const order = await request.json();

    const { data, error } = await supabase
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
          status: order.status,
          created_at: order.createdAt,
        },
      ])
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Handle GET: Tracking order by ID
export async function GET(request: Request) {
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Map DB fields back to frontend interface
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
