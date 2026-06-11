import { MapPin } from "lucide-react";

interface LocationSectionProps {
  venueName: string | null;
  venueAddress: string | null;
  mapUrl: string | null;
  colors: {
    primary: string;
    background: string;
    text: string;
  };
}

export function LocationSection({ venueName, venueAddress, mapUrl, colors }: LocationSectionProps) {
  if (!venueName && !venueAddress && !mapUrl) return null;

  return (
    <section className="py-24 px-6 lg:px-8 bg-muted/20 select-none">
      <div className="max-w-4xl mx-auto space-y-12 text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight" style={{ color: colors.primary }}>
          Wedding Location
        </h2>

        <div className="space-y-2 max-w-md mx-auto">
          <MapPin className="h-6 w-6 text-amber-600 mx-auto" />
          <h3 className="text-xl font-bold font-playfair text-foreground">{venueName}</h3>
          <p className="text-sm text-muted-foreground font-light leading-relaxed">{venueAddress}</p>
        </div>

        {mapUrl && (
          <div className="relative w-full rounded-2xl overflow-hidden shadow-lg border border-zinc-200 bg-white aspect-[16/9]">
            <iframe
              src={mapUrl}
              className="w-full h-full border-none"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Wedding venue location google map map"
            />
          </div>
        )}
      </div>
    </section>
  );
}
