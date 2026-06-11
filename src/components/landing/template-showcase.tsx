"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Search, ArrowUpRight } from "lucide-react";

const templates = [
  {
    id: "modern-minimalist",
    name: "Modern Minimalist",
    description: "Sleek sans-serif typography, fluid grids, and a contemporary aesthetic.",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
    category: "Modern",
    isPremium: false,
  },
  {
    id: "royal-gold-navy",
    name: "Royal Gold & Navy",
    description: "Deep navy backgrounds, royal gold accents, elegant borders, and classical serif fonts.",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
    category: "Luxury",
    isPremium: true,
  },
  {
    id: "pure-whitespace",
    name: "Pure Whitespace",
    description: "Quiet and elegant layout focusing on pure white backgrounds and charcoal typography.",
    thumbnail: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600",
    category: "Minimal",
    isPremium: false,
  },
  {
    id: "angkor-gold-heritage",
    name: "Angkor Gold Heritage",
    description: "Cultural layout decorated with traditional Khmer ornaments, warm gold, and crimson.",
    thumbnail: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=600",
    category: "Traditional",
    isPremium: true,
  },
  {
    id: "blush-rose-garden",
    name: "Blush Rose Garden",
    description: "Soft romantic layouts decorated with watercolor floral and rose gold elements.",
    thumbnail: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600",
    category: "Floral",
    isPremium: false,
  },
  {
    id: "timeless-champagne",
    name: "Timeless Champagne",
    description: "Elegant gold-themed layout with soft ivory, champagne accents, and editorial design.",
    thumbnail: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600",
    category: "Elegant",
    isPremium: true,
  },
];

export function TemplateShowcase() {
  return (
    <section id="templates" className="py-24 px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight text-foreground">
            Explore Our <span className="text-gradient-gold">Design Templates</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Choose from a collection of premium, handcrafted wedding templates that will fit your precise theme.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                {/* Image Area */}
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image
                    src={template.thumbnail}
                    alt={template.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="secondary" className="bg-white/90 text-zinc-900 border-none font-semibold">
                      {template.category}
                    </Badge>
                    {template.isPremium && (
                      <Badge variant="outline" className="bg-amber-600/95 text-white border-none font-semibold">
                        Premium
                      </Badge>
                    )}
                  </div>
                </div>

                <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-foreground font-playfair">{template.name}</h3>
                    <p className="text-muted-foreground text-sm font-light leading-relaxed">{template.description}</p>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <Link href={`/templates/${template.id}`} className="w-full">
                      <Button variant="outline" className="w-full group/btn border-border hover:bg-muted py-5 rounded-lg transition-all duration-200">
                        Preview Template <ArrowUpRight className="ml-2 h-4 w-4 opacity-70 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link href="/templates">
            <Button className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white shadow-md rounded-full px-8 py-6 font-semibold">
              Browse All Templates
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
