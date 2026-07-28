-- Boje proizvoda — SAMO ovaj fajl pokreni u Supabase SQL Editor
-- (NE pokreći schema.sql ponovo — baza već postoji)

CREATE TABLE IF NOT EXISTS colors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  hex TEXT NOT NULL DEFAULT '#cccccc',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS color_id UUID REFERENCES colors(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS products_color_id_idx ON products(color_id);

ALTER TABLE colors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read colors" ON colors;
CREATE POLICY "Public read colors" ON colors
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin manage colors" ON colors;
CREATE POLICY "Admin manage colors" ON colors
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

INSERT INTO colors (name, slug, hex, sort_order) VALUES
  ('Bež', 'bez', '#d4c4a8', 1),
  ('Bela', 'bela', '#f5f5f0', 2),
  ('Siva', 'siva', '#9ca3af', 3),
  ('Antracit', 'antracit', '#4a4a4a', 4),
  ('Crna', 'crna', '#1a1a1a', 5),
  ('Braon', 'braon', '#8b6914', 6),
  ('Zlatna', 'zlatna', '#d4af37', 7),
  ('Teget', 'teget', '#1e3a5f', 8)
ON CONFLICT (slug) DO NOTHING;
