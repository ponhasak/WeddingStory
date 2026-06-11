-- ============================================
-- WeddingStory — Seed Data (Templates & Categories)
-- ============================================

-- Insert Template Categories
INSERT INTO public.template_categories (name, slug, description) VALUES
('Modern', 'modern', 'Sleek, clean layouts with contemporary typography and interactive features.'),
('Luxury', 'luxury', 'Opulent designs featuring deep rich colors, gold accents, and grand structures.'),
('Minimal', 'minimal', 'Understated elegance with ample white space, fine typography, and simple lines.'),
('Traditional Khmer', 'traditional-khmer', 'Specially designed for Khmer weddings, incorporating traditional gold/crimson patterns and layout.'),
('Floral', 'floral', 'Romantic layouts decorated with botanical and watercolor floral elements.'),
('Elegant Gold', 'elegant-gold', 'A timeless, sophisticated design with delicate serifs and soft cream/gold accents.')
ON CONFLICT (name) DO NOTHING;

-- Insert Templates with JSON configurations
INSERT INTO public.templates (name, description, thumbnail_url, category, is_premium, is_published, config) VALUES

-- 1. Modern Template
(
  'Modern Minimalist',
  'A sleek, screen-fitting template with modern sans-serif typography, fluid grids, and a contemporary aesthetic.',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
  'modern',
  false,
  true,
  '{
    "colors": {
      "primary": "#2563EB",
      "secondary": "#4B5563",
      "accent": "#F59E0B",
      "background": "#FFFFFF",
      "text": "#1F2937"
    },
    "fonts": {
      "heading": "Poppins",
      "body": "Poppins"
    },
    "sections": ["hero", "story", "events", "gallery", "rsvp", "wishes"],
    "layout": "modern-grid",
    "animations": true
  }'::jsonb
),

-- 2. Luxury Template
(
  'Royal Gold & Navy',
  'An opulent template featuring deep navy backgrounds, royal gold accents, elegant borders, and classical serif fonts.',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
  'luxury',
  true,
  true,
  '{
    "colors": {
      "primary": "#1E3A8A",
      "secondary": "#D4AF37",
      "accent": "#F59E0B",
      "background": "#0F172A",
      "text": "#F8FAFC"
    },
    "fonts": {
      "heading": "Playfair Display",
      "body": "Poppins"
    },
    "sections": ["hero", "story", "events", "gallery", "gifts", "music", "rsvp", "wishes"],
    "layout": "luxury-centered",
    "animations": true
  }'::jsonb
),

-- 3. Minimal Template
(
  'Pure Whitespace',
  'A quiet and elegant layout focusing on pure white backgrounds, charcoal grey typography, and expansive spacing.',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600',
  'minimal',
  false,
  true,
  '{
    "colors": {
      "primary": "#111827",
      "secondary": "#4B5563",
      "accent": "#9CA3AF",
      "background": "#F9FAFB",
      "text": "#111827"
    },
    "fonts": {
      "heading": "Playfair Display",
      "body": "Poppins"
    },
    "sections": ["hero", "story", "gallery", "rsvp"],
    "layout": "minimalist-clean",
    "animations": false
  }'::jsonb
),

-- 4. Traditional Khmer Template
(
  'Angkor Gold Heritage',
  'A cultural template decorated with traditional Khmer ornaments, warm gold, crimson shades, and elegant typography.',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=600',
  'traditional',
  true,
  true,
  '{
    "colors": {
      "primary": "#991B1B",
      "secondary": "#D4AF37",
      "accent": "#F59E0B",
      "background": "#FFFDF9",
      "text": "#78350F"
    },
    "fonts": {
      "heading": "Playfair Display",
      "body": "Poppins"
    },
    "sections": ["hero", "couple-intro", "story", "events", "gallery", "gifts", "music", "rsvp", "wishes"],
    "layout": "traditional-khmer",
    "animations": true
  }'::jsonb
),

-- 5. Floral Template
(
  'Blush Rose Garden',
  'A soft and romantic template featuring watercolor flower accents, rose gold details, and gentle script-style headers.',
  'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600',
  'floral',
  false,
  true,
  '{
    "colors": {
      "primary": "#DB2777",
      "secondary": "#FDA4AF",
      "accent": "#6B7280",
      "background": "#FFF5F5",
      "text": "#374151"
    },
    "fonts": {
      "heading": "Playfair Display",
      "body": "Poppins"
    },
    "sections": ["hero", "story", "gallery", "events", "music", "rsvp"],
    "layout": "floral-romantic",
    "animations": true
  }'::jsonb
),

-- 6. Elegant Gold Template
(
  'Timeless Champagne',
  'An elegant gold-themed layout with soft ivory, champagne gold accents, and delicate editorial design elements.',
  'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600',
  'elegant',
  true,
  true,
  '{
    "colors": {
      "primary": "#C5A880",
      "secondary": "#E5D1B8",
      "accent": "#A38A67",
      "background": "#FCF9F5",
      "text": "#2C2A29"
    },
    "fonts": {
      "heading": "Playfair Display",
      "body": "Poppins"
    },
    "sections": ["hero", "story", "events", "gallery", "gifts", "music", "rsvp", "wishes"],
    "layout": "elegant-gold",
    "animations": true
  }'::jsonb
);
