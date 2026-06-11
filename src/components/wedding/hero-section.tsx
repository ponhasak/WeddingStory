"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface HeroSectionProps {
  brideName: string;
  groomName: string;
  weddingDate: string | null;
  coverImage: string | null;
}

export function HeroSection({ brideName, groomName, weddingDate, coverImage }: HeroSectionProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!weddingDate) return;

    const targetDate = new Date(weddingDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [weddingDate]);

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 bg-cover bg-center select-none"
      style={{
        backgroundImage: coverImage ? `url(${coverImage})` : "url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200')",
      }}
    >
      {/* Background Dim Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Main Couple Brand Header */}
      <div className="relative text-white space-y-6 z-10 max-w-4xl">
        <span className="font-playfair text-xl italic tracking-wider text-amber-200 block animate-fade-in">
          Save the Date
        </span>
        <h1 className="text-5xl md:text-7xl font-bold font-playfair tracking-wide leading-tight drop-shadow-sm">
          {brideName} & {groomName}
        </h1>
        
        {weddingDate && (
          <p className="text-sm md:text-base tracking-widest uppercase text-zinc-300 font-light border-y border-white/20 py-2 max-w-sm mx-auto">
            {new Date(weddingDate).toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        )}

        {/* Countdown Timer Grid */}
        {weddingDate && (
          <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-lg mx-auto pt-6 text-center animate-slide-up">
            {[
              { label: "Days", val: timeLeft.days },
              { label: "Hours", val: timeLeft.hours },
              { label: "Mins", val: timeLeft.minutes },
              { label: "Secs", val: timeLeft.seconds },
            ].map((unit) => (
              <div key={unit.label} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-3 sm:p-4 min-w-[70px] sm:min-w-[90px] shadow-lg">
                <span className="text-2xl sm:text-4xl font-bold font-playfair block tracking-tight text-amber-200">
                  {unit.val}
                </span>
                <span className="text-[10px] text-zinc-300 uppercase tracking-wider font-light pt-0.5 block">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating details icon footer */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-xs flex flex-col items-center gap-2 select-none z-10">
        <Heart className="h-4 w-4 fill-white/20 animate-pulse" />
        <span className="tracking-wider uppercase font-light">Scroll Down</span>
      </div>
    </section>
  );
}
