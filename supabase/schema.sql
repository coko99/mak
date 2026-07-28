-- MAK Nameštaj — Supabase schema
-- Run in Supabase SQL Editor, then create Storage bucket: product scripts/setup-storage.mjs

-- Enums
CREATE TYPE order_status AS ENUM (
  'new',
  'confirmed',
  'in_progress',
  'delivered',
  'cancelled'
);

CREATE TYPE delivery_method AS ENUM (
  'pickup',
  'delivery',
  'phone_agreement'
);

CREATE TYPE payment_method AS ENUM (
  'agreement',
  'on_delivery',
  'bank_transfer'
);

-- Categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Products
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT,
  description TEXT,
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  old_price NUMERIC(12, 2) CHECK (old_price IS NULL OR old_price >= 0),
  dimensions TEXT,
  color TEXT,
  material TEXT,
  availability TEXT,
  main_image_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_on_sale BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX products_category_id_idx ON products(category_id);
CREATE INDEX products_is_active_idx ON products(is_active);
CREATE INDEX products_is_featured_idx ON products(is_featured);
CREATE INDEX products_is_on_sale_idx ON products(is_on_sale);

-- Product images
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX product_images_product_id_idx ON product_images(product_id);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT NOT NULL UNIQUE,
  access_token UUID NOT NULL DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_city TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  delivery_method delivery_method NOT NULL,
  payment_method payment_method NOT NULL,
  note TEXT,
  subtotal NUMERIC(12, 2) NOT NULL CHECK (subtotal >= 0),
  delivery_price NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (delivery_price >= 0),
  total NUMERIC(12, 2) NOT NULL CHECK (total >= 0),
  status order_status NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX orders_status_idx ON orders(status);
CREATE INDEX orders_created_at_idx ON orders(created_at DESC);
CREATE UNIQUE INDEX orders_access_token_idx ON orders(access_token);

-- Order items
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  product_price NUMERIC(12, 2) NOT NULL CHECK (product_price >= 0),
  quantity INT NOT NULL CHECK (quantity > 0),
  line_total NUMERIC(12, 2) NOT NULL CHECK (line_total >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX order_items_order_id_idx ON order_items(order_id);

-- Admin users (linked to Supabase Auth)
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Seed categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Garniture', 'garniture', 'Udobne garniture za dnevni boravak', 1),
  ('Ugaone garniture', 'ugaone-garniture', 'Prostrane ugaone garniture za moderan dom', 2),
  ('Fotelje', 'fotelje', 'Fotelje za opuštanje i uživanje', 3),
  ('Stolovi', 'stolovi', 'Stolovi za dnevni boravak i trpezariju', 4),
  ('Klub stolovi', 'klub-stolovi', 'Klub stolovi i pomoćni stolovi', 5),
  ('Stolice', 'stolice', 'Stolice za dom i poslovni prostor', 6),
  ('Barske stolice', 'barske-stolice', 'Barske stolice za kuhinjska ostrva i barove', 7),
  ('Trpezarijski setovi', 'trpezarijski-setovi', 'Kompletni trpezarijski setovi', 8);

-- RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Public read: categories
CREATE POLICY "Public read categories" ON categories
  FOR SELECT USING (true);

-- Public read: active products
CREATE POLICY "Public read active products" ON products
  FOR SELECT USING (is_active = true);

-- Admin full access products
CREATE POLICY "Admin manage products" ON products
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

-- Public read product images (for active products)
CREATE POLICY "Public read product images" ON product_images
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM products p
      WHERE p.id = product_images.product_id AND p.is_active = true
    )
  );

CREATE POLICY "Admin manage product images" ON product_images
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

-- Orders se kreiraju isključivo preko server action (service role)
-- Public insert policies uklonjene iz bezbednosnih razloga

CREATE POLICY "Admin read orders" ON orders
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin update orders" ON orders
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin read order items" ON order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

CREATE POLICY "Admin read admin_users" ON admin_users
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admin manage categories" ON categories
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

-- Storage: run scripts/setup-storage.mjs and supabase/storage.sql
