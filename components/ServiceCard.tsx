"use client";

import { Service } from '@/lib/config';
import { Button } from './ui/button';
import { formatUSDC } from '@/lib/utils';
import { Check } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
}

export function ServiceCard({ service, onSelect }: ServiceCardProps) {
  return (
    <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-white">
      <div className="text-4xl mb-4">{service.icon}</div>
      <h3 className="text-xl font-bold mb-2">{service.name}</h3>
      <p className="text-gray-600 mb-4">{service.description}</p>
      
      <div className="mb-4">
        <div className="text-3xl font-bold text-purple-600">
          {formatUSDC(service.price)}
        </div>
        <div className="text-sm text-gray-500">{service.unit}</div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-500 mb-2">Delivery: {service.deliveryTime}</div>
      </div>

      <ul className="space-y-2 mb-6">
        {service.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm">
            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        onClick={() => onSelect(service)}
        className="w-full bg-purple-600 hover:bg-purple-700"
      >
        Order Now
      </Button>
    </div>
  );
}

