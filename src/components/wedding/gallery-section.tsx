import Image from "next/image";
import type { SiteGallery } from "@/types";

interface GallerySectionProps {
  gallery: SiteGallery[] | undefined;
  colors: {
    primary: string;
    background: string;
    text: string;
  };
}

export function GallerySection({ gallery, colors }: GallerySectionProps) {
  if (!gallery || gallery.length === 0) return null;

  return (
    <section className="py-24 px-6 lg:px-8 bg-muted/20 select-none">
      <div className="max-w-5xl mx-auto space-y-12">
        <h2 className="text-3xl md:text-5xl font-bold font-playfair text-center tracking-tight" style={{ color: colors.primary }}>
          Moments Captured
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-zinc-200 bg-white group cursor-pointer transition duration-300"
            >
              <Image
                src={photo.image_url}
                alt={photo.caption || "Wedding gallery photo"}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition duration-550 group-hover:scale-103"
                unoptimized
              />
              {photo.caption && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                  <p className="text-xs text-white font-medium truncate max-w-full">
                    {photo.caption}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
