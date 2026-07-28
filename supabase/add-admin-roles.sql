-- Uloge admina i praćenje porudžbina po zaposlenom
-- Pokreni u Supabase SQL Editor (jednom)

ALTER TABLE admin_users
  ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'staff',
  ADD COLUMN IF NOT EXISTS display_name TEXT,
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();

ALTER TABLE admin_users
  DROP CONSTRAINT IF EXISTS admin_users_role_check;

ALTER TABLE admin_users
  ADD CONSTRAINT admin_users_role_check
  CHECK (role IN ('super_admin', 'staff'));

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS handled_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS closed_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS closed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS status_updated_by UUID REFERENCES admin_users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS orders_handled_by_idx ON orders(handled_by);
CREATE INDEX IF NOT EXISTS orders_closed_by_idx ON orders(closed_by);
CREATE INDEX IF NOT EXISTS admin_users_role_idx ON admin_users(role);

-- Prvi admin postaje glavni (super_admin)
UPDATE admin_users
SET role = 'super_admin',
    display_name = COALESCE(display_name, split_part(email, '@', 1))
WHERE id = (
  SELECT id FROM admin_users ORDER BY created_at ASC LIMIT 1
);

-- I postojeći nmtrade nalog uvek glavni admin
UPDATE admin_users
SET role = 'super_admin',
    is_active = true,
    display_name = COALESCE(display_name, split_part(email, '@', 1))
WHERE email = 'nmtradekrusevac@gmail.com';

-- SECURITY DEFINER funkcije sprečavaju infinite recursion u RLS politici
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND role = 'super_admin'
      AND is_active = true
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin_user()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND is_active = true
  );
$$;

DROP POLICY IF EXISTS "Super admin manage admin_users" ON admin_users;
CREATE POLICY "Super admin manage admin_users" ON admin_users
  FOR ALL
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());
