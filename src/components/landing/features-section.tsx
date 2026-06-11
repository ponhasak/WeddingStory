"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Image as ImageIcon,
  Music,
  QrCode,
  CheckSquare,
  Clock,
  Info,
  Smartphone,
  Share2,
} from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Create Wedding Website",
    description: "Design a dedicated site for your wedding. Add stories, quotes, dates, and customize theme colors and typography.",
  },
  {
    icon: ImageIcon,
    title: "Upload Gallery Photos",
    description: "Share the timeline of your relationship, from the day you met to the proposal, with interactive high-res image galleries.",
  },
  {
    icon: Music,
    title: "Background Music",
    description: "Upload your favorite MP3 track as background music to create the perfect romantic mood for your visitors.",
  },
  {
    icon: QrCode,
    title: "Cambodian QR Gifts",
    description: "Set up bank gifts with ease by uploading custom ABA, ACLEDA, and Wing QR codes for instant digital envelopes.",
  },
  {
    icon: CheckSquare,
    title: "RSVP Management",
    description: "Collect attendance replies instantly. Get guest details, diet requests, plus-one numbers, and personal wishes.",
  },
  {
    icon: Clock,
    title: "Countdown Timer",
    description: "Build excitement with a beautiful real-time countdown timer ticking down the months, days, hours, and minutes.",
  },
  {
    icon: Info,
    title: "Guest Information",
    description: "Provide clear details about the venue, reception timing, schedule of ceremonies, and parking slots.",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description: "Every template is engineered to adapt flawlessly to smartphones, tablets, laptops, and wide screens.",
  },
  {
    icon: Share2,
    title: "Shareable link",
    description: "Get a clean, premium custom link like `weddingstory.com/w/username` that you can instantly share via Telegram or Facebook.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Decorative floral element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-50/30 dark:bg-rose-950/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight text-foreground">
            Everything You Need to <span className="text-gradient-gold">Share Your Story</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Simple to build, delightful to visit. Our platform comes packed with features crafted specifically for modern weddings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group p-8 rounded-xl border border-border/80 bg-card hover:bg-muted/10 hover:border-amber-600/30 transition-all duration-300 flex flex-col space-y-4"
              >
                <div className="h-12 w-12 rounded-lg bg-amber-50 dark:bg-amber-950/20 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground font-playfair">{feature.title}</h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed flex-1">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
