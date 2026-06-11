import { createAdminClient } from "@/lib/supabase/admin";
import { notFound } from "next/navigation";
import { HeroSection } from "@/components/wedding/hero-section";
import { CoupleSection } from "@/components/wedding/couple-section";
import { GallerySection } from "@/components/wedding/gallery-section";
import { TimelineSection } from "@/components/wedding/timeline-section";
import { LocationSection } from "@/components/wedding/location-section";
import { GiftSection } from "@/components/wedding/gift-section";
import { RSVPSection } from "@/components/wedding/rsvp-section";
import { WishesSection } from "@/components/wedding/wishes-section";
import { MusicPlayer } from "@/components/wedding/music-player";
import { constructWeddingSiteMetadata } from "@/lib/metadata";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const supabase = createAdminClient();
  const { data: site } = await supabase
    .from("wedding_sites")
    .select("bride_name, groom_name, wedding_date, cover_image_url")
    .eq("slug", slug)
    .single();

  if (!site) return {};

  return constructWeddingSiteMetadata({
    brideName: site.bride_name,
    groomName: site.groom_name,
    weddingDate: site.wedding_date,
    coverImage: site.cover_image_url,
    slug,
  });
}

export default async function PublicWeddingPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const supabase = createAdminClient();

  // Query site details with full relations
  const { data: site, error } = await supabase
    .from("wedding_sites")
    .select("*, gallery:site_gallery(*), events:site_events(*), music:site_music(*), qr_codes:site_qr_codes(*), wishes:guest_messages(*)")
    .eq("slug", slug)
    .single();

  if (error || !site) {
    return notFound();
  }

  // Site must be published to be visible publicly
  if (site.status !== "published") {
    return notFound();
  }

  // Track page view in background analytics
  await supabase.from("analytics").insert({
    site_id: site.id,
    page_path: `/w/${slug}`,
    referrer: null,
  });

  const colors = site.theme_colors || {
    primary: "#C8A951",
    secondary: "#D4A574",
    accent: "#E8C4C4",
    background: "#FFFBF5",
    text: "#2D2D2D",
  };

  const activeMusic = site.music?.find((m: any) => m.is_active);

  return (
    <div className="relative w-full min-h-screen">
      {/* 1. Hero Cover */}
      <HeroSection
        brideName={site.bride_name}
        groomName={site.groom_name}
        weddingDate={site.wedding_date}
        coverImage={site.cover_image_url}
      />

      {/* 2. Love Story */}
      <CoupleSection
        brideName={site.bride_name}
        groomName={site.groom_name}
        story={site.story}
        colors={colors}
      />

      {/* 3. Photo Gallery */}
      <GallerySection
        gallery={site.gallery}
        colors={colors}
      />

      {/* 4. Timeline Ceremonies */}
      <TimelineSection
        events={site.events}
        colors={colors}
      />

      {/* 5. Google Maps Location */}
      <LocationSection
        venueName={site.venue_name}
        venueAddress={site.venue_address}
        mapUrl={site.venue_map_url}
        colors={colors}
      />

      {/* 6. Bank QR Gifts */}
      <GiftSection
        qrCodes={site.qr_codes}
        colors={colors}
      />

      {/* 7. RSVP Invitation */}
      {site.rsvp_enabled && (
        <RSVPSection
          siteId={site.id}
          colors={colors}
        />
      )}

      {/* 8. Wishes Guest Book Wall */}
      {site.wishes_enabled && (
        <WishesSection
          siteId={site.id}
          wishes={site.wishes}
          colors={colors}
        />
      )}

      {/* 9. Floating MP3 Music Player */}
      {site.music_enabled && activeMusic && (
        <MusicPlayer
          url={activeMusic.file_url}
          autoplay={site.music_autoplay}
        />
      )}
    </div>
  );
}
