import { Heart } from "lucide-react";

interface CoupleSectionProps {
  brideName: string;
  groomName: string;
  story: string | null;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
}

export function CoupleSection({ brideName, groomName, story, colors }: CoupleSectionProps) {
  if (!story) return null;

  return (
    <section className="py-24 px-6 lg:px-8 text-center select-none" style={{ backgroundColor: colors.background, color: colors.text }}>
      <div className="max-w-3xl mx-auto space-y-8">
        <Heart className="h-6 w-6 mx-auto animate-pulse" style={{ color: colors.primary, fill: `${colors.primary}30` }} />
        
        <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight" style={{ color: colors.primary }}>
          Our Love Story
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-2xl font-semibold font-playfair tracking-wider">
          <span>{brideName}</span>
          <Heart className="h-4 w-4 fill-amber-500 text-amber-500" />
          <span>{groomName}</span>
        </div>

        <p className="text-sm md:text-base leading-relaxed font-light whitespace-pre-line text-zinc-650 max-w-2xl mx-auto">
          {story}
        </p>
      </div>
    </section>
  );
}
