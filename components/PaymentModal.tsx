"use client";

import { useState } from 'react';
import { Service, PAYMENT_WALLET } from '@/lib/config';
import { Button } from './ui/button';
import { formatUSDC } from '@/lib/utils';
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import { X, Loader2, CheckCircle2 } from 'lucide-react';

interface PaymentModalProps {
  service: Service | null;
  onClose: () => void;
}

export function PaymentModal({ service, onClose }: PaymentModalProps) {
  const [email, setEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const { address, isConnected } = useAccount();
  const { data: hash, sendTransaction, isPending } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  if (!service) return null;

  const handlePayment = async () => {
    if (!email || !requirements || !address) {
      alert('Please fill in all fields and connect your wallet');
      return;
    }

    // Send MATIC payment (in production, would use USDC token transfer)
    const amountInWei = parseUnits(service.price.toString(), 18); // Using MATIC for demo
    
    sendTransaction({
      to: PAYMENT_WALLET as `0x${string}`,
      value: amountInWei,
    });
  };

  // Create order when transaction is successful
  if (isSuccess && hash && !isCreatingOrder) {
    setIsCreatingOrder(true);
    
    fetch('/api/orders/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceId: service.id,
        serviceName: service.name,
        price: service.price,
        customerEmail: email,
        customerWallet: address,
        requirements,
        txHash: hash,
      }),
    })
      .then(res => res.json())
      .then(data => {
        console.log('Order created:', data);
      })
      .catch(error => {
        console.error('Error creating order:', error);
      });
  }

  if (isSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-4">
            Your order has been received and is being processed.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-4 text-left">
            <p className="text-sm text-blue-800 mb-2">
              <strong>What happens next:</strong>
            </p>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>✓ Payment confirmed on blockchain</li>
              <li>✓ AI processing your request</li>
              <li>✓ Results will be emailed to {email}</li>
              <li>✓ Delivery time: {service.deliveryTime.toLowerCase()}</li>
            </ul>
          </div>
          <p className="text-xs text-gray-500 mb-4">
            Transaction: {hash?.slice(0, 10)}...{hash?.slice(-8)}
          </p>
          <Button onClick={onClose} className="w-full">
            Done
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold">Order {service.name}</h2>
            <p className="text-gray-600">{formatUSDC(service.price)} - {service.unit}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email Address *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-3 py-2 border rounded-md"
              required
            />
            <p className="text-xs text-gray-500 mt-1">We'll send your deliverables here</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Requirements *</label>
            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Describe what you need in detail..."
              className="w-full px-3 py-2 border rounded-md h-32"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Be specific to get the best results</p>
          </div>

          {!isConnected ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <p className="text-sm text-yellow-800">
                Please connect your wallet first to make a payment.
              </p>
            </div>
          ) : (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <p className="text-sm text-blue-800 mb-2">
                <strong>Payment Details:</strong>
              </p>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Amount: {formatUSDC(service.price)}</li>
                <li>• Network: Polygon</li>
                <li>• Delivery: {service.deliveryTime}</li>
                <li>• Processing: Fully automated</li>
              </ul>
            </div>
          )}

          <Button
            onClick={handlePayment}
            disabled={!isConnected || isPending || isConfirming || !email || !requirements}
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            {isPending || isConfirming ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {isPending ? 'Confirm in Wallet...' : 'Processing...'}
              </>
            ) : (
              `Pay ${formatUSDC(service.price)}`
            )}
          </Button>

          <p className="text-xs text-gray-500 text-center">
            Payments are processed on Polygon network. Make sure you have enough MATIC for gas fees (~$0.01).
          </p>
        </div>
      </div>
    </div>
  );
}

