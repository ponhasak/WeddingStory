import { createClient } from "@/lib/supabase/server";
import { Template, TemplateCategoryRecord } from "@/types";

export const fallbackTemplates: Template[] = [
  {
    id: "modern-minimalist",
    name: "Modern Minimalist",
    description: "A sleek, screen-fitting template with modern sans-serif typography, fluid grids, and a contemporary aesthetic.",
    thumbnail_url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
    category: "modern",
    is_premium: false,
    is_published: true,
    config: {
      colors: {
        primary: "#2563EB",
        secondary: "#4B5563",
        accent: "#F59E0B",
        background: "#FFFFFF",
        text: "#1F2937"
      },
      fonts: {
        heading: "Poppins",
        body: "Poppins"
      },
      sections: ["hero", "story", "events", "gallery", "rsvp", "wishes"],
      layout: "modern-grid",
      animations: true
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "royal-gold-navy",
    name: "Royal Gold & Navy",
    description: "An opulent template featuring deep navy backgrounds, royal gold accents, elegant borders, and classical serif fonts.",
    thumbnail_url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
    category: "luxury",
    is_premium: true,
    is_published: true,
    config: {
      colors: {
        primary: "#1E3A8A",
        secondary: "#D4AF37",
        accent: "#F59E0B",
        background: "#0F172A",
        text: "#F8FAFC"
      },
      fonts: {
        heading: "Playfair Display",
        body: "Poppins"
      },
      sections: ["hero", "story", "events", "gallery", "gifts", "music", "rsvp", "wishes"],
      layout: "luxury-centered",
      animations: true
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "pure-whitespace",
    name: "Pure Whitespace",
    description: "A quiet and elegant layout focusing on pure white backgrounds, charcoal grey typography, and expansive spacing.",
    thumbnail_url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600",
    category: "minimal",
    is_premium: false,
    is_published: true,
    config: {
      colors: {
        primary: "#111827",
        secondary: "#4B5563",
        accent: "#9CA3AF",
        background: "#F9FAFB",
        text: "#111827"
      },
      fonts: {
        heading: "Playfair Display",
        body: "Poppins"
      },
      sections: ["hero", "story", "gallery", "rsvp"],
      layout: "minimalist-clean",
      animations: false
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "angkor-gold-heritage",
    name: "Angkor Gold Heritage",
    description: "A cultural template decorated with traditional Khmer ornaments, warm gold, crimson shades, and elegant typography.",
    thumbnail_url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=600",
    category: "traditional",
    is_premium: true,
    is_published: true,
    config: {
      colors: {
        primary: "#991B1B",
        secondary: "#D4AF37",
        accent: "#F59E0B",
        background: "#FFFDF9",
        text: "#78350F"
      },
      fonts: {
        heading: "Playfair Display",
        body: "Poppins"
      },
      sections: ["hero", "couple-intro", "story", "events", "gallery", "gifts", "music", "rsvp", "wishes"],
      layout: "traditional-khmer",
      animations: true
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "blush-rose-garden",
    name: "Blush Rose Garden",
    description: "A soft and romantic template featuring watercolor flower accents, rose gold details, and gentle script-style headers.",
    thumbnail_url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600",
    category: "floral",
    is_premium: false,
    is_published: true,
    config: {
      colors: {
        primary: "#DB2777",
        secondary: "#FDA4AF",
        accent: "#6B7280",
        background: "#FFF5F5",
        text: "#374151"
      },
      fonts: {
        heading: "Playfair Display",
        body: "Poppins"
      },
      sections: ["hero", "story", "gallery", "events", "music", "rsvp"],
      layout: "floral-romantic",
      animations: true
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "timeless-champagne",
    name: "Timeless Champagne",
    description: "An elegant gold-themed layout with soft ivory, champagne gold accents, and delicate editorial design elements.",
    thumbnail_url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600",
    category: "elegant",
    is_premium: true,
    is_published: true,
    config: {
      colors: {
        primary: "#C5A880",
        secondary: "#E5D1B8",
        accent: "#A38A67",
        background: "#FCF9F5",
        text: "#2C2A29"
      },
      fonts: {
        heading: "Playfair Display",
        body: "Poppins"
      },
      sections: ["hero", "story", "events", "gallery", "gifts", "music", "rsvp", "wishes"],
      layout: "elegant-gold",
      animations: true
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export async function getTemplates(): Promise<Template[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("templates")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: true });

    if (error || !data || data.length === 0) {
      return fallbackTemplates;
    }
    return data as Template[];
  } catch {
    return fallbackTemplates;
  }
}

export async function getTemplateById(id: string): Promise<Template | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("templates")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      const fallback = fallbackTemplates.find((t) => t.id === id);
      return fallback || null;
    }
    return data as Template;
  } catch {
    const fallback = fallbackTemplates.find((t) => t.id === id);
    return fallback || null;
  }
}
