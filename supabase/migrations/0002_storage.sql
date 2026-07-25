-- Bucket configuration for Product Images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('produtos', 'produtos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies
-- 1. Everyone can read public images
CREATE POLICY "Public Access for products" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'produtos');

-- 2. Admins can upload
CREATE POLICY "Admins can upload products" 
ON storage.objects FOR INSERT 
WITH CHECK (bucket_id = 'produtos' AND auth.uid() IN (SELECT id FROM public.administrators));

-- 3. Admins can update
CREATE POLICY "Admins can update products" 
ON storage.objects FOR UPDATE 
USING (bucket_id = 'produtos' AND auth.uid() IN (SELECT id FROM public.administrators));

-- 4. Admins can delete
CREATE POLICY "Admins can delete products" 
ON storage.objects FOR DELETE 
USING (bucket_id = 'produtos' AND auth.uid() IN (SELECT id FROM public.administrators));
