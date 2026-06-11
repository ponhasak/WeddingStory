-- ============================================
-- WeddingStory — Storage Bucket Creation & RLS Policies
-- ============================================
-- Run this in your Supabase SQL editor to set up buckets and their policies

-- Create buckets if they don't exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('avatars', 'avatars', true, 5242880, ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp']),
  ('template-thumbnails', 'template-thumbnails', true, 10485760, ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp']),
  ('gallery', 'gallery', true, 15728640, ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp']),
  ('music', 'music', true, 15728640, ARRAY['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg']),
  ('videos', 'videos', true, 52428800, ARRAY['video/mp4', 'video/webm', 'video/quicktime']),
  ('qr-codes', 'qr-codes', true, 5242880, ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp'])
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- RLS policies for storage objects

-- 1. Avatars Bucket
CREATE POLICY "Public Access to Avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Authenticated users can upload avatars"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'avatars');

CREATE POLICY "Users can update own avatar"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can delete own avatar"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'avatars');

-- 2. Template Thumbnails Bucket (Admins only)
CREATE POLICY "Public Access to Template Thumbnails"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'template-thumbnails');

CREATE POLICY "Admins can manage template thumbnails"
  ON storage.objects FOR ALL
  TO authenticated
  USING (
    bucket_id = 'template-thumbnails' AND
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- 3. Gallery Bucket
CREATE POLICY "Public Access to Gallery"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'gallery');

CREATE POLICY "Authenticated users can upload gallery photos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'gallery' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update own gallery photos"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'gallery' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own gallery photos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'gallery' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- 4. Music Bucket
CREATE POLICY "Public Access to Music"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'music');

CREATE POLICY "Authenticated users can upload music"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'music' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own music"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'music' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- 5. Videos Bucket
CREATE POLICY "Public Access to Videos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'videos');

CREATE POLICY "Authenticated users can upload videos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'videos' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own videos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'videos' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- 6. QR Codes Bucket
CREATE POLICY "Public Access to QR Codes"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'qr-codes');

CREATE POLICY "Authenticated users can upload qr codes"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'qr-codes' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update own qr codes"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'qr-codes' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own qr codes"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'qr-codes' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );
