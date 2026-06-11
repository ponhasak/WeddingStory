"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50/50 via-background to-background">
      {/* Decorative floating shapes */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl animate-float [animation-delay:2s]" />

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 rounded-full border border-amber-200/50"
        >
          <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Share Your Special Day Elegantly
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold font-playfair tracking-tight text-foreground max-w-4xl leading-[1.15]"
        >
          Build a Beautiful <span className="text-gradient-gold">Wedding Website</span> in Minutes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light leading-relaxed"
        >
          Choose from elegant, responsive templates. Customize your story, timeline, photo gallery, background music, and bank QR gifts. Share your live page with guests in one click.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 pt-2"
        >
          <Link href="/register">
            <Button className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white shadow-lg shadow-amber-600/20 hover:shadow-amber-600/30 font-semibold py-7 px-8 text-base rounded-full transition-all duration-300 transform hover:-translate-y-0.5">
              Start Free Today
            </Button>
          </Link>
          <Link href="#templates">
            <Button
              variant="outline"
              className="border-border hover:bg-muted font-medium py-7 px-8 text-base rounded-full transition-all duration-300"
            >
              View Templates
            </Button>
          </Link>
        </motion.div>

        {/* Large wedding website preview mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-5xl pt-12"
        >
          <div className="relative group p-2 rounded-2xl bg-white/40 dark:bg-black/20 backdrop-blur-md border border-white/60 dark:border-white/10 shadow-2xl overflow-hidden aspect-[16/9]">
            {/* Window chrome header */}
            <div className="h-8 w-full bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 rounded-t-xl flex items-center px-4 space-x-1.5">
              <span className="w-3 h-3 bg-red-400 rounded-full" />
              <span className="w-3 h-3 bg-yellow-400 rounded-full" />
              <span className="w-3 h-3 bg-green-400 rounded-full" />
              <span className="w-40 h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md text-[9px] text-zinc-400 flex items-center justify-center ml-4">
                weddingstory.com/w/sophany-wedding
              </span>
            </div>
            
            {/* Live mockup content */}
            <div className="relative w-full h-[calc(100%-2rem)] rounded-b-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200"
                alt="WeddingStory platform mockup preview"
                fill
                priority
                className="object-cover object-top scale-100 group-hover:scale-102 transition-transform duration-7000 ease-out"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 md:p-12 text-left text-white">
                <div className="flex items-center space-x-2 mb-2 text-rose-300">
                  <Heart className="h-5 w-5 fill-rose-300" />
                  <span className="text-xs uppercase tracking-wider font-semibold">Live Preview</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-playfair font-bold">Sophany & Raksmey</h3>
                <p className="text-sm md:text-base text-zinc-300 font-light max-w-md mt-2">
                  Join us on November 25, 2026 at the Rosewood Grand Ballroom, Phnom Penh.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
