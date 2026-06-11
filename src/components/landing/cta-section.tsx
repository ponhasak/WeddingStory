"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-amber-600 to-rose-500 text-white">
      {/* Decorative vectors */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
      <div className="absolute top-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm shadow-md"
        >
          <Heart className="h-6 w-6 fill-white text-white" />
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight leading-tight">
          Create Your Dream Wedding Website
        </h2>

        <p className="text-white/80 max-w-xl mx-auto text-sm md:text-base font-light leading-relaxed">
          Start building your online wedding invitation website for free. Connect with guests, manage RSVPs, and share your beautiful story.
        </p>

        <div className="pt-2">
          <Link href="/register">
            <Button className="bg-white hover:bg-zinc-100 text-amber-900 hover:text-amber-950 font-bold px-8 py-7 text-base rounded-full shadow-lg transition-transform hover:-translate-y-0.5">
              Start Building Free
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
