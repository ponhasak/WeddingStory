"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Monitor, Tablet, Smartphone, Calendar, MapPin, Heart, Music, MessageSquare, QrCode } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function BuilderPreview() {
  const { siteData, devicePreview } = useBuilderStore();

  if (!siteData) return null;

  // Viewport widths
  const getWidthClass = () => {
    switch (devicePreview) {
      case "mobile":
        return "max-w-[375px] h-[calc(100vh-10rem)] my-auto rounded-2xl shadow-2xl border-4 border-zinc-800";
      case "tablet":
        return "max-w-[768px] h-[calc(100vh-8rem)] my-auto rounded-2xl shadow-xl border-4 border-zinc-800";
      default:
        return "w-full h-full";
    }
  };

  const colors = siteData.theme_colors || {
    primary: "#C8A951",
    secondary: "#D4A574",
    accent: "#E8C4C4",
    background: "#FFFBF5",
    text: "#2D2D2D",
  };

  const fonts = siteData.theme_fonts || {
    heading: "Playfair Display",
    body: "Poppins",
  };

  return (
    <div className="flex-grow flex items-center justify-center p-6 bg-zinc-900 overflow-hidden relative">
      <div
        className={`w-full bg-[#FFFDF9] text-[#2D2D2D] transition-all duration-300 overflow-y-auto select-none ${getWidthClass()}`}
        style={{
          backgroundColor: colors.background,
          color: colors.text,
          fontFamily: fonts.body === "Poppins" ? "var(--font-poppins)" : "sans-serif",
        }}
      >
        {/* Mock Browser Header (only shown in desktop/tablet style) */}
        {devicePreview !== "mobile" && (
          <div className="h-8 bg-zinc-100 border-b border-zinc-200 flex items-center px-4 sticky top-0 z-10 shrink-0 select-none">
            <div className="flex space-x-1.5 shrink-0">
              <span className="w-2.5 h-2.5 bg-red-400 rounded-full" />
              <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full" />
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full" />
            </div>
            <span className="text-[10px] text-zinc-400 font-medium select-none truncate ml-4">
              weddingstory.com/w/{siteData.slug}
            </span>
          </div>
        )}

        {/* Cover / Hero View */}
        <div
          className="relative h-80 flex flex-col justify-center items-center text-center p-8 bg-cover bg-center"
          style={{
            backgroundImage: siteData.cover_image_url ? `url(${siteData.cover_image_url})` : "url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200')",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative text-white space-y-2.5 z-10">
            <span className="text-xs uppercase tracking-wider text-amber-200">
              Join Us in Celebrating
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold font-playfair tracking-wide leading-tight">
              {siteData.bride_name || "Bride"} & {siteData.groom_name || "Groom"}
            </h1>
            <p className="text-xs tracking-widest uppercase text-zinc-300">
              {siteData.wedding_date ? new Date(siteData.wedding_date).toLocaleDateString() : "Wedding Date"}
            </p>
          </div>

          {/* Floating Indicators */}
          {siteData.music_enabled && (
            <div className="absolute bottom-4 right-4 h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
              <Music className="h-4 w-4 animate-spin-slow" />
            </div>
          )}
        </div>

        {/* Story Section */}
        {siteData.story && (
          <div className="max-w-xl mx-auto py-12 px-6 text-center space-y-4">
            <Heart className="h-5 w-5 mx-auto" style={{ color: colors.primary, fill: `${colors.primary}30` }} />
            <h2 className="text-xl font-bold font-playfair" style={{ color: colors.primary }}>Our Story</h2>
            <p className="text-xs leading-relaxed font-light whitespace-pre-line text-zinc-600">
              {siteData.story}
            </p>
          </div>
        )}

        {/* Gallery View */}
        {siteData.gallery && siteData.gallery.length > 0 && (
          <div className="max-w-xl mx-auto py-10 px-6 space-y-6">
            <h2 className="text-xl font-bold font-playfair text-center" style={{ color: colors.primary }}>Photo Gallery</h2>
            <div className="grid grid-cols-3 gap-2">
              {siteData.gallery.map((photo) => (
                <div key={photo.id} className="relative aspect-square rounded-md overflow-hidden bg-zinc-100 shadow-sm border border-zinc-200">
                  <Image src={photo.image_url} alt="Gallery" fill className="object-cover" unoptimized />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedule/Events Section */}
        {siteData.events && siteData.events.length > 0 && (
          <div className="bg-zinc-50/50 border-y border-zinc-100 py-12 px-6">
            <div className="max-w-xl mx-auto space-y-6">
              <h2 className="text-xl font-bold font-playfair text-center" style={{ color: colors.primary }}>Event Schedule</h2>
              <div className="space-y-4">
                {siteData.events.map((evt) => (
                  <div key={evt.id} className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm space-y-1">
                    <h3 className="font-bold text-sm">{evt.title}</h3>
                    <p className="text-xs text-zinc-500 font-light">{evt.time}</p>
                    {evt.location && <p className="text-[11px] text-zinc-400 font-light">{evt.location}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Location / Venues Details */}
        {(siteData.venue_name || siteData.venue_address) && (
          <div className="max-w-xl mx-auto py-12 px-6 space-y-6 text-center">
            <h2 className="text-xl font-bold font-playfair" style={{ color: colors.primary }}>Wedding Location</h2>
            <div className="space-y-1 text-xs">
              <h3 className="font-semibold text-sm">{siteData.venue_name}</h3>
              <p className="text-zinc-500 font-light">{siteData.venue_address}</p>
            </div>
          </div>
        )}

        {/* Gift QR Envelopes */}
        {siteData.qr_codes && siteData.qr_codes.length > 0 && (
          <div className="bg-[#FAF6EE] py-12 px-6 border-t border-zinc-100">
            <div className="max-w-xl mx-auto space-y-6 text-center">
              <h2 className="text-xl font-bold font-playfair" style={{ color: colors.primary }}>Gift Registry QR</h2>
              <div className="grid grid-cols-2 gap-4">
                {siteData.qr_codes.map((qr) => (
                  <div key={qr.id} className="bg-white p-4 rounded-xl border border-amber-100 shadow-sm space-y-2 text-center">
                    <p className="text-xs font-bold">{qr.bank_name}</p>
                    <div className="relative aspect-square w-24 mx-auto border border-zinc-100 bg-zinc-50 rounded-lg overflow-hidden flex items-center justify-center">
                      <QrCode className="h-10 w-10 text-zinc-400" />
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-none truncate max-w-[120px] font-semibold">{qr.account_name}</p>
                    <p className="text-[9px] text-zinc-500 leading-none">{qr.account_number}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer Area */}
        <div className="py-10 text-center text-[10px] text-zinc-400 tracking-wider font-light uppercase border-t border-zinc-100">
          Created with WeddingStory
        </div>
      </div>
    </div>
  );
}
