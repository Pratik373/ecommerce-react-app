-- Run this in Supabase SQL Editor
-- Go to: https://supabase.com/dashboard/project/ueuboqiishjyqturonje/sql

-- Create products table
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price FLOAT8 NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert sample data
INSERT INTO products (name, price, category, description) VALUES
  ('Laptop', 999, 'Electronics', 'Powerful laptop for work and gaming'),
  ('Headphones', 199, 'Electronics', 'Noise-cancelling wireless headphones'),
  ('Coffee Maker', 89, 'Home', 'Automatic coffee maker with timer');

-- Disable Row Level Security (for development only!)
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
