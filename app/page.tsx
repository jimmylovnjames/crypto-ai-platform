"use client";

import { useState } from 'react';
import { WalletConnect } from '@/components/WalletConnect';
import { ServiceCard } from '@/components/ServiceCard';
import { PaymentModal } from '@/components/PaymentModal';
import { SERVICES, Service } from '@/lib/config';
import { Sparkles, Zap, Shield, Clock } from 'lucide-react';

export default function Home() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-purple-600" />
            <h1 className="text-2xl font-bold">AI Services Hub</h1>
          </div>
          <WalletConnect />
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          AI-Powered Services
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Pay with crypto. Get instant AI-powered solutions. Fully automated delivery.
        </p>
        
        {/* Features */}
        <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
          <div className="flex flex-col items-center gap-2">
            <Zap className="h-8 w-8 text-purple-600" />
            <h3 className="font-semibold">Instant Delivery</h3>
            <p className="text-sm text-gray-600">Most services delivered instantly</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Shield className="h-8 w-8 text-purple-600" />
            <h3 className="font-semibold">Secure Payments</h3>
            <p className="text-sm text-gray-600">Crypto payments on Polygon</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Clock className="h-8 w-8 text-purple-600" />
            <h3 className="font-semibold">24/7 Automated</h3>
            <p className="text-sm text-gray-600">Always available, no waiting</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Sparkles className="h-8 w-8 text-purple-600" />
            <h3 className="font-semibold">AI-Powered</h3>
            <p className="text-sm text-gray-600">Latest AI technology</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-12">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelect={setSelectedService}
            />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              1
            </div>
            <h4 className="font-semibold mb-2">Connect Wallet</h4>
            <p className="text-gray-600">Connect your MetaMask or any Web3 wallet</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              2
            </div>
            <h4 className="font-semibold mb-2">Choose & Pay</h4>
            <p className="text-gray-600">Select a service and pay with USDC or MATIC</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              3
            </div>
            <h4 className="font-semibold mb-2">Get Results</h4>
            <p className="text-gray-600">Receive your AI-generated results via email</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600">
          <p>© 2025 AI Services Hub. Powered by AI. Payments on Polygon.</p>
          <p className="text-sm mt-2">Autonomous AI services platform</p>
        </div>
      </footer>

      {/* Payment Modal */}
      {selectedService && (
        <PaymentModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
}
