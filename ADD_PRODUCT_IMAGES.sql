-- Add image_url column to products table for product images
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Add images column for multiple images (future enhancement)
ALTER TABLE products ADD COLUMN IF NOT EXISTS images TEXT[];

-- Add description column if it doesn't exist (for better product info)
ALTER TABLE products ADD COLUMN IF NOT EXISTS description TEXT;

-- Update existing products to have a default description
UPDATE products SET description = 'No description available' WHERE description IS NULL;
