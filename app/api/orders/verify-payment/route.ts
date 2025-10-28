import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { createPublicClient, http } from 'viem';
import { polygon } from 'viem/chains';
import { PAYMENT_WALLET } from '@/lib/config';

const publicClient = createPublicClient({
  chain: polygon,
  transport: http(),
});

export async function POST(request: NextRequest) {
  try {
    const { orderId, txHash } = await request.json();

    if (!orderId || !txHash) {
      return NextResponse.json(
        { error: 'Missing orderId or txHash' },
        { status: 400 }
      );
    }

    // Get transaction from blockchain
    const transaction = await publicClient.getTransaction({
      hash: txHash as `0x${string}`,
    });

    if (!transaction) {
      return NextResponse.json(
        { error: 'Transaction not found' },
        { status: 404 }
      );
    }

    // Verify transaction is to our wallet
    const isValidRecipient = transaction.to?.toLowerCase() === PAYMENT_WALLET.toLowerCase();
    
    if (!isValidRecipient) {
      await supabase
        .from('orders')
        .update({ payment_status: 'failed', error_message: 'Invalid recipient' })
        .eq('id', orderId);

      return NextResponse.json(
        { error: 'Payment sent to wrong address' },
        { status: 400 }
      );
    }

    // Get transaction receipt to confirm it's mined
    const receipt = await publicClient.getTransactionReceipt({
      hash: txHash as `0x${string}`,
    });

    const isConfirmed = receipt.status === 'success';

    // Update order with payment status
    const { error } = await supabase
      .from('orders')
      .update({
        payment_status: isConfirmed ? 'confirmed' : 'failed',
        payment_amount: transaction.value.toString(),
        status: isConfirmed ? 'processing' : 'failed',
      })
      .eq('id', orderId);

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to update order' },
        { status: 500 }
      );
    }

    // If payment confirmed, trigger order processing
    if (isConfirmed) {
      fetch(`${request.nextUrl.origin}/api/orders/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      }).catch(console.error);
    }

    return NextResponse.json({
      success: true,
      paymentStatus: isConfirmed ? 'confirmed' : 'failed',
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    );
  }
}

