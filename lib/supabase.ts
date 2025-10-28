import { createClient } from '@supabase/supabase-js';

// These will be environment variables in production
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Order type
export interface Order {
  id: string;
  created_at: string;
  updated_at: string;
  service_id: string;
  service_name: string;
  price: number;
  customer_email: string;
  customer_wallet: string;
  requirements: string;
  tx_hash?: string;
  payment_amount?: string;
  payment_status: 'pending' | 'confirmed' | 'failed';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  result_url?: string;
  error_message?: string;
  delivered_at?: string;
  delivery_email_sent: boolean;
}

