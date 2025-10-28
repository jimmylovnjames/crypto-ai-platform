-- Orders table to track all service orders
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Service details
  service_id TEXT NOT NULL,
  service_name TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  
  -- Customer details
  customer_email TEXT NOT NULL,
  customer_wallet TEXT NOT NULL,
  requirements TEXT NOT NULL,
  
  -- Payment details
  tx_hash TEXT UNIQUE,
  payment_amount TEXT,
  payment_status TEXT DEFAULT 'pending', -- pending, confirmed, failed
  
  -- Order processing
  status TEXT DEFAULT 'pending', -- pending, processing, completed, failed
  result_url TEXT,
  error_message TEXT,
  
  -- Delivery
  delivered_at TIMESTAMP WITH TIME ZONE,
  delivery_email_sent BOOLEAN DEFAULT FALSE
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_orders_tx_hash ON orders(tx_hash);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

