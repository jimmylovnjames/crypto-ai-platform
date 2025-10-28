import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { z } from 'zod';

const createOrderSchema = z.object({
  serviceId: z.string(),
  serviceName: z.string(),
  price: z.number(),
  customerEmail: z.string().email(),
  customerWallet: z.string(),
  requirements: z.string(),
  txHash: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = createOrderSchema.parse(body);

    // Create order in database
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        service_id: data.serviceId,
        service_name: data.serviceName,
        price: data.price,
        customer_email: data.customerEmail,
        customer_wallet: data.customerWallet,
        requirements: data.requirements,
        tx_hash: data.txHash,
        payment_status: 'pending',
        status: 'pending',
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to create order' },
        { status: 500 }
      );
    }

    // Trigger payment verification (async)
    // In production, this would be handled by a webhook or cron job
    fetch(`${request.nextUrl.origin}/api/orders/verify-payment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: order.id, txHash: data.txHash }),
    }).catch(console.error);

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Invalid request data' },
      { status: 400 }
    );
  }
}

