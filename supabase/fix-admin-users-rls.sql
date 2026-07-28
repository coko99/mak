-- Ispravlja "infinite recursion detected in policy for relation admin_users"
-- Politika super_admin ne sme direktno da SELECT-uje admin_users u USING klauzuli.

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

-- Admin read admin_users (user_id = auth.uid()) ostaje iz schema.sql

-- Zameni rekurzivne EXISTS provere na ostalim tabelama
DROP POLICY IF EXISTS "Admin manage products" ON products;
CREATE POLICY "Admin manage products" ON products
  FOR ALL USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

DROP POLICY IF EXISTS "Admin manage product images" ON product_images;
CREATE POLICY "Admin manage product images" ON product_images
  FOR ALL USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

DROP POLICY IF EXISTS "Admin read orders" ON orders;
CREATE POLICY "Admin read orders" ON orders
  FOR SELECT USING (public.is_admin_user());

DROP POLICY IF EXISTS "Admin update orders" ON orders;
CREATE POLICY "Admin update orders" ON orders
  FOR UPDATE USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

DROP POLICY IF EXISTS "Admin read order items" ON order_items;
CREATE POLICY "Admin read order items" ON order_items
  FOR SELECT USING (public.is_admin_user());

DROP POLICY IF EXISTS "Admin manage categories" ON categories;
CREATE POLICY "Admin manage categories" ON categories
  FOR ALL USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

DROP POLICY IF EXISTS "Admin manage colors" ON colors;
CREATE POLICY "Admin manage colors" ON colors
  FOR ALL USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());
