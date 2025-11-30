-- Run in Supabase SQL Editor: https://supabase.com/dashboard/project/ueuboqiishjyqturonje/sql

-- First, drop existing policies if any
DROP POLICY IF EXISTS "Anyone can view products" ON products;
DROP POLICY IF EXISTS "Authenticated users can create products" ON products;
DROP POLICY IF EXISTS "Authenticated users can update products" ON products;
DROP POLICY IF EXISTS "Authenticated users can delete products" ON products;

-- 1. Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 2. Allow everyone to READ products (anon users too!)
CREATE POLICY "Anyone can view products"
ON products FOR SELECT
TO anon, authenticated
USING (true);

-- 3. Only authenticated users can INSERT
CREATE POLICY "Authenticated users can create products"
ON products FOR INSERT
TO authenticated
WITH CHECK (true);

-- 4. Only authenticated users can UPDATE
CREATE POLICY "Authenticated users can update products"
ON products FOR UPDATE
TO authenticated
USING (true);

-- 5. Only authenticated users can DELETE
CREATE POLICY "Authenticated users can delete products"
ON products FOR DELETE
TO authenticated
USING (true);
