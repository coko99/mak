-- Bezbednost porudžbina: ukloni javni INSERT, dodaj access_token za potvrdu porudžbine
-- Pokreni u Supabase SQL Editor (jednom)

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS access_token UUID NOT NULL DEFAULT gen_random_uuid();

CREATE UNIQUE INDEX IF NOT EXISTS orders_access_token_idx ON orders(access_token);

-- Porudžbine se kreiraju isključivo preko server action (service role)
DROP POLICY IF EXISTS "Public insert orders" ON orders;
DROP POLICY IF EXISTS "Public insert order items" ON order_items;
