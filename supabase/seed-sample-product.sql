-- Primer proizvoda (pokreni u SQL Editor ako ne koristiš scripts/setup-admin.mjs)
INSERT INTO products (
  category_id,
  name,
  slug,
  short_description,
  description,
  price,
  old_price,
  dimensions,
  color,
  material,
  availability,
  is_active,
  is_featured,
  is_on_sale
)
SELECT
  c.id,
  'Garnitura Como 3+2',
  'garnitura-como-3-2',
  'Moderna i udobna garnitura za dnevni boravak.',
  'Garnitura Como 3+2 idealna je za opremanje dnevnog boravka. Dostupna u više boja i materijala po dogovoru.',
  89900,
  99900,
  '220 x 90 cm',
  'Bež',
  'Tkanina',
  'Na stanju',
  true,
  true,
  true
FROM categories c
WHERE c.slug = 'garniture'
ON CONFLICT (slug) DO NOTHING;
