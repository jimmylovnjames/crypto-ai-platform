import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { processOrder } from '@/lib/ai-processor';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { orderId } = await request.json();

    if (!orderId) {
      return NextResponse.json(
        { error: 'Missing orderId' },
        { status: 400 }
      );
    }

    // Get order from database
    const { data: order, error: fetchError } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (fetchError || !order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // Check if order is already processed
    if (order.status === 'completed') {
      return NextResponse.json({ message: 'Order already processed' });
    }

    // Check if payment is confirmed
    if (order.payment_status !== 'confirmed') {
      return NextResponse.json(
        { error: 'Payment not confirmed' },
        { status: 400 }
      );
    }

    // Update status to processing
    await supabase
      .from('orders')
      .update({ status: 'processing' })
      .eq('id', orderId);

    // Process the order using AI
    const result = await processOrder(order.service_id, order.requirements);

    if (!result.success) {
      // Update order with error
      await supabase
        .from('orders')
        .update({
          status: 'failed',
          error_message: result.error,
        })
        .eq('id', orderId);

      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    // Send result via email
    try {
      await resend.emails.send({
        from: 'AI Services Hub <noreply@aiserviceshub.com>',
        to: order.customer_email,
        subject: `Your ${order.service_name} is Ready!`,
        html: `
          <h1>Your Order is Complete!</h1>
          <p>Thank you for using AI Services Hub. Your ${order.service_name} has been processed.</p>
          <hr />
          <div style="white-space: pre-wrap; font-family: monospace;">
            ${result.result}
          </div>
          <hr />
          <p><small>Order ID: ${order.id}</small></p>
          <p><small>Transaction: ${order.tx_hash}</small></p>
        `,
      });

      // Update order as completed
      await supabase
        .from('orders')
        .update({
          status: 'completed',
          result_url: result.result,
          delivered_at: new Date().toISOString(),
          delivery_email_sent: true,
        })
        .eq('id', orderId);

      return NextResponse.json({
        success: true,
        message: 'Order processed and delivered',
      });
    } catch (emailError) {
      console.error('Email error:', emailError);
      
      // Still mark as completed but note email failed
      await supabase
        .from('orders')
        .update({
          status: 'completed',
          result_url: result.result,
          delivery_email_sent: false,
          error_message: 'Result generated but email delivery failed',
        })
        .eq('id', orderId);

      return NextResponse.json({
        success: true,
        message: 'Order processed but email delivery failed',
        result: result.result,
      });
    }
  } catch (error) {
    console.error('Error processing order:', error);
    return NextResponse.json(
      { error: 'Failed to process order' },
      { status: 500 }
    );
  }
}

