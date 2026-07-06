-- Supabase Storage policies for product-images bucket
-- Prvo pokreni: node scripts/setup-storage.mjs (ili kreiraj bucket ručno)

-- Public read for product images
CREATE POLICY "Public read product-images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'product-images');

-- Admin upload/update/delete (authenticated admin users)
CREATE POLICY "Admin upload product-images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'product-images'
  AND EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Admin update product-images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'product-images'
  AND EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Admin delete product-images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'product-images'
  AND EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  )
);
