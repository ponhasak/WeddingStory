import { Clock, MapPin } from "lucide-react";
import type { SiteEvent } from "@/types";

interface TimelineSectionProps {
  events: SiteEvent[] | undefined;
  colors: {
    primary: string;
    background: string;
    text: string;
  };
}

export function TimelineSection({ events, colors }: TimelineSectionProps) {
  if (!events || events.length === 0) return null;

  return (
    <section className="py-24 px-6 lg:px-8 select-none" style={{ backgroundColor: colors.background, color: colors.text }}>
      <div className="max-w-4xl mx-auto space-y-16">
        <h2 className="text-3xl md:text-5xl font-bold font-playfair text-center tracking-tight" style={{ color: colors.primary }}>
          Ceremonies & Schedule
        </h2>

        {/* Timeline Path */}
        <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-4 md:ml-1/2 space-y-12">
          {events.map((evt) => (
            <div key={evt.id} className="relative pl-8 md:pl-0 md:w-1/2 md:odd:ml-auto md:even:mr-auto md:odd:pl-8 md:even:pr-8 md:even:text-right">
              {/* Dot indicator */}
              <div
                className="absolute left-0 md:left-auto md:right-0 top-1.5 translate-y-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-zinc-950 shadow-sm"
                style={{
                  backgroundColor: colors.primary,
                  transform: "translateX(-50%)",
                }}
              />

              <div className="bg-white/80 dark:bg-zinc-900/60 backdrop-blur-sm p-6 rounded-xl border border-zinc-200/60 dark:border-zinc-850 shadow-sm space-y-2">
                <div className="flex items-center space-x-2 md:justify-end md:even:flex-row-reverse text-xs text-amber-700/80 font-bold">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>{evt.time}</span>
                </div>
                <h3 className="font-bold font-playfair text-lg text-foreground">{evt.title}</h3>
                {evt.location && (
                  <p className="text-xs text-muted-foreground flex items-center space-x-1 justify-start md:even:justify-end font-light">
                    <MapPin className="h-3 w-3 shrink-0 text-zinc-400" />
                    <span>{evt.location}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
