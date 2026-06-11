-- ============================================
-- WeddingStory — Complete Database Schema
-- ============================================
-- Run this in your Supabase SQL editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- PROFILES (extends auth.users)
-- ============================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'premium')),
  stripe_customer_id TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ============================================
-- TEMPLATE CATEGORIES
-- ============================================
CREATE TABLE IF NOT EXISTS public.template_categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- TEMPLATES
-- ============================================
CREATE TABLE IF NOT EXISTS public.templates (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  category TEXT NOT NULL DEFAULT 'modern' CHECK (category IN ('luxury', 'modern', 'traditional', 'floral', 'elegant', 'premium', 'minimal')),
  is_premium BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT true,
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER templates_updated_at
  BEFORE UPDATE ON public.templates
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ============================================
-- WEDDING SITES
-- ============================================
CREATE TABLE IF NOT EXISTS public.wedding_sites (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  template_id UUID REFERENCES public.templates(id) ON DELETE SET NULL,
  slug TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  bride_name TEXT NOT NULL DEFAULT '',
  groom_name TEXT NOT NULL DEFAULT '',
  wedding_date DATE,
  venue_name TEXT,
  venue_address TEXT,
  venue_map_url TEXT,
  story TEXT,
  story_sections JSONB DEFAULT '[]'::jsonb,
  cover_image_url TEXT,
  video_url TEXT,
  theme_colors JSONB DEFAULT '{"primary":"#C8A951","secondary":"#D4A574","accent":"#E8C4C4","background":"#FFFBF5","text":"#2D2D2D"}'::jsonb,
  theme_fonts JSONB DEFAULT '{"heading":"Playfair Display","body":"Poppins"}'::jsonb,
  social_links JSONB DEFAULT '{}'::jsonb,
  rsvp_enabled BOOLEAN NOT NULL DEFAULT true,
  wishes_enabled BOOLEAN NOT NULL DEFAULT true,
  music_enabled BOOLEAN NOT NULL DEFAULT true,
  music_autoplay BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_wedding_sites_user_id ON public.wedding_sites(user_id);
CREATE INDEX idx_wedding_sites_slug ON public.wedding_sites(slug);
CREATE INDEX idx_wedding_sites_status ON public.wedding_sites(status);

CREATE TRIGGER wedding_sites_updated_at
  BEFORE UPDATE ON public.wedding_sites
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ============================================
-- SITE GALLERY
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_gallery (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_site_gallery_site_id ON public.site_gallery(site_id);

-- ============================================
-- SITE EVENTS (Timeline)
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  time TIME,
  location TEXT,
  icon TEXT DEFAULT 'calendar',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_site_events_site_id ON public.site_events(site_id);

-- ============================================
-- SITE MUSIC
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_music (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_site_music_site_id ON public.site_music(site_id);

-- ============================================
-- SITE QR CODES (Payment)
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_qr_codes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  bank_name TEXT NOT NULL,
  account_name TEXT,
  account_number TEXT,
  qr_image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_site_qr_codes_site_id ON public.site_qr_codes(site_id);

-- ============================================
-- RSVP RESPONSES
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_rsvp (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  guest_email TEXT,
  guest_phone TEXT,
  status TEXT NOT NULL DEFAULT 'attending' CHECK (status IN ('attending', 'not_attending', 'maybe')),
  number_of_guests INTEGER NOT NULL DEFAULT 1,
  dietary_requirements TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_site_rsvp_site_id ON public.site_rsvp(site_id);

-- ============================================
-- GUEST MESSAGES (Wish Wall)
-- ============================================
CREATE TABLE IF NOT EXISTS public.guest_messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  message TEXT NOT NULL,
  avatar_url TEXT,
  is_approved BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_guest_messages_site_id ON public.guest_messages(site_id);

-- ============================================
-- SUBSCRIPTIONS
-- ============================================
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  stripe_subscription_id TEXT UNIQUE,
  stripe_customer_id TEXT,
  plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'premium')),
  status TEXT NOT NULL DEFAULT 'inactive' CHECK (status IN ('active', 'canceled', 'past_due', 'trialing', 'inactive')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at TIMESTAMPTZ,
  canceled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_user_id ON public.subscriptions(user_id);

CREATE TRIGGER subscriptions_updated_at
  BEFORE UPDATE ON public.subscriptions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ============================================
-- PAYMENTS
-- ============================================
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES public.subscriptions(id) ON DELETE SET NULL,
  stripe_payment_intent_id TEXT UNIQUE,
  amount INTEGER NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'usd',
  status TEXT NOT NULL DEFAULT 'pending',
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payments_user_id ON public.payments(user_id);

-- ============================================
-- ANALYTICS
-- ============================================
CREATE TABLE IF NOT EXISTS public.analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  page_path TEXT NOT NULL DEFAULT '/',
  visitor_id TEXT,
  referrer TEXT,
  user_agent TEXT,
  country TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_analytics_site_id ON public.analytics(site_id);
CREATE INDEX idx_analytics_created_at ON public.analytics(created_at);

-- ============================================
-- ANALYTICS DAILY (Aggregated)
-- ============================================
CREATE TABLE IF NOT EXISTS public.analytics_daily (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_id UUID NOT NULL REFERENCES public.wedding_sites(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  unique_visitors INTEGER NOT NULL DEFAULT 0,
  rsvp_count INTEGER NOT NULL DEFAULT 0,
  UNIQUE(site_id, date)
);

CREATE INDEX idx_analytics_daily_site_id ON public.analytics_daily(site_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Templates (public read, admin write)
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published templates"
  ON public.templates FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can do everything with templates"
  ON public.templates FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Template Categories (public read)
ALTER TABLE public.template_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view categories"
  ON public.template_categories FOR SELECT
  USING (true);

-- Wedding Sites
ALTER TABLE public.wedding_sites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sites"
  ON public.wedding_sites FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create sites"
  ON public.wedding_sites FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sites"
  ON public.wedding_sites FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own sites"
  ON public.wedding_sites FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Published sites are public"
  ON public.wedding_sites FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admins can view all sites"
  ON public.wedding_sites FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Site Gallery
ALTER TABLE public.site_gallery ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own gallery"
  ON public.site_gallery FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Public gallery for published sites"
  ON public.site_gallery FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND status = 'published'
    )
  );

-- Site Events
ALTER TABLE public.site_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own events"
  ON public.site_events FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Public events for published sites"
  ON public.site_events FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND status = 'published'
    )
  );

-- Site Music
ALTER TABLE public.site_music ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own music"
  ON public.site_music FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Public music for published sites"
  ON public.site_music FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND status = 'published'
    )
  );

-- Site QR Codes
ALTER TABLE public.site_qr_codes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own qr codes"
  ON public.site_qr_codes FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Public qr codes for published sites"
  ON public.site_qr_codes FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND status = 'published'
    )
  );

-- RSVP
ALTER TABLE public.site_rsvp ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own site rsvps"
  ON public.site_rsvp FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can submit rsvp to published sites"
  ON public.site_rsvp FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND status = 'published' AND rsvp_enabled = true
    )
  );

-- Guest Messages
ALTER TABLE public.guest_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own site messages"
  ON public.guest_messages FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can submit message to published sites"
  ON public.guest_messages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND status = 'published' AND wishes_enabled = true
    )
  );

CREATE POLICY "Approved messages are public"
  ON public.guest_messages FOR SELECT
  USING (
    is_approved = true AND EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND status = 'published'
    )
  );

-- Subscriptions
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own subscriptions"
  ON public.subscriptions FOR SELECT
  USING (auth.uid() = user_id);

-- Payments
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own payments"
  ON public.payments FOR SELECT
  USING (auth.uid() = user_id);

-- Analytics
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own site analytics"
  ON public.analytics FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert analytics"
  ON public.analytics FOR INSERT
  WITH CHECK (true);

-- Analytics Daily
ALTER TABLE public.analytics_daily ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own analytics daily"
  ON public.analytics_daily FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.wedding_sites WHERE id = site_id AND user_id = auth.uid()
    )
  );
