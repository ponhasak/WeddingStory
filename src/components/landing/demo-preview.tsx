"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Monitor, Tablet, Smartphone, Heart, MapPin, Calendar, Music, QrCode } from "lucide-react";
import Image from "next/image";

type Device = "desktop" | "tablet" | "mobile";

export function DemoPreview() {
  const [device, setDevice] = useState<Device>("desktop");

  const getWidthClass = () => {
    switch (device) {
      case "mobile":
        return "max-w-[375px] h-[640px]";
      case "tablet":
        return "max-w-[768px] h-[800px]";
      default:
        return "max-w-full h-[600px]";
    }
  };

  return (
    <section className="py-24 px-6 lg:px-8 bg-muted/20">
      <div className="max-w-7xl mx-auto space-y-12 flex flex-col items-center">
        <div className="text-center space-y-4 max-w-xl">
          <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight text-foreground">
            Experience the <span className="text-gradient-gold">Interactive Preview</span>
          </h2>
          <p className="text-muted-foreground font-light">
            Check out how your wedding page adapts dynamically across different viewport sizes. Try switching device modes!
          </p>
        </div>

        {/* Viewport Toggles */}
        <div className="flex items-center space-x-2 bg-background border border-border/80 shadow-sm rounded-full p-1.5 z-10">
          <Button
            variant={device === "desktop" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setDevice("desktop")}
            className="rounded-full px-4"
          >
            <Monitor className="h-4 w-4 mr-2" /> Desktop
          </Button>
          <Button
            variant={device === "tablet" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setDevice("tablet")}
            className="rounded-full px-4"
          >
            <Tablet className="h-4 w-4 mr-2" /> Tablet
          </Button>
          <Button
            variant={device === "mobile" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setDevice("mobile")}
            className="rounded-full px-4"
          >
            <Smartphone className="h-4 w-4 mr-2" /> Mobile
          </Button>
        </div>

        {/* Browser Simulator Frame */}
        <div className="w-full flex justify-center">
          <div
            className={`w-full bg-background border border-border shadow-2xl rounded-2xl overflow-hidden transition-all duration-500 ease-in-out ${getWidthClass()}`}
          >
            {/* Window Top Bar */}
            <div className="h-10 w-full bg-zinc-100 dark:bg-zinc-900 border-b border-border flex items-center justify-between px-6">
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-3 bg-red-400 rounded-full" />
                <span className="w-3 h-3 bg-yellow-400 rounded-full" />
                <span className="w-3 h-3 bg-green-400 rounded-full" />
              </div>
              <span className="text-xs text-muted-foreground font-medium select-none truncate max-w-[200px]">
                weddingstory.com/w/sophany-wedding
              </span>
              <div className="w-10" />
            </div>

            {/* Inner Content (Wedding Site Sim) */}
            <div className="relative w-full h-[calc(100%-2.5rem)] overflow-y-auto bg-[#FFFDF9] text-[#4B3E2F]">
              {/* Cover/Hero Section */}
              <div className="relative h-96 flex flex-col justify-center items-center text-center p-8 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center">
                <div className="absolute inset-0 bg-black/45" />
                <div className="relative text-white space-y-3 z-10">
                  <span className="font-playfair text-lg italic tracking-wider text-amber-200">
                    We Are Getting Married
                  </span>
                  <h3 className="text-3xl md:text-5xl font-bold font-playfair tracking-wide leading-tight">
                    Sophany & Raksmey
                  </h3>
                  <div className="flex justify-center space-x-6 pt-3 text-xs uppercase tracking-widest border-t border-white/20">
                    <span>Nov 25, 2026</span>
                    <span>Phnom Penh</span>
                  </div>
                </div>
              </div>

              {/* Story Section */}
              <div className="max-w-xl mx-auto py-16 px-6 text-center space-y-6">
                <Heart className="h-6 w-6 text-amber-600 fill-amber-600/20 mx-auto" />
                <h4 className="text-2xl font-bold font-playfair">Our Story</h4>
                <p className="text-sm font-light leading-relaxed text-[#6B5A47]">
                  From meeting in university to a romantic proposal on the beaches of Kep, we have grown together through laughters, travels, and dreams. Now we are excited to start this new chapter with you!
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-md">
                    <Image
                      src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=400"
                      alt="Bride"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-md">
                    <Image
                      src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=400"
                      alt="Groom"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Details & Location */}
              <div className="bg-[#FAF6EE] py-16 px-6">
                <div className="max-w-xl mx-auto space-y-8 text-center">
                  <h4 className="text-2xl font-bold font-playfair">Events & Location</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl border border-amber-100 shadow-sm space-y-3">
                      <Calendar className="h-6 w-6 text-amber-600 mx-auto" />
                      <h5 className="font-semibold font-playfair text-base">Holy Matrimony</h5>
                      <p className="text-xs text-muted-foreground font-light">08:00 AM – 11:00 AM</p>
                      <p className="text-xs text-muted-foreground font-light">Traditional Khmer Ceremony</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-amber-100 shadow-sm space-y-3">
                      <MapPin className="h-6 w-6 text-amber-600 mx-auto" />
                      <h5 className="font-semibold font-playfair text-base">Wedding Reception</h5>
                      <p className="text-xs text-muted-foreground font-light">06:00 PM – Late</p>
                      <p className="text-xs text-muted-foreground font-light">Rosewood Grand Ballroom, PP</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
