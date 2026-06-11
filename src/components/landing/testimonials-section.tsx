"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sophany K.",
    role: "Bride (Nov 2026)",
    quote: "Creating our website was so easy! Our guests loved the traditional Khmer layout and the map directions. Collecting RSVPs saved us hours of messaging on Telegram.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    initials: "SK",
  },
  {
    name: "Dara S.",
    role: "Groom (Jan 2027)",
    quote: "The ABA QR integration is a game-changer. Our friends sent wedding gifts instantly via QR. The background music played perfectly, and the setup was completely frictionless.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    initials: "DS",
  },
  {
    name: "Bopha M.",
    role: "Bride (Dec 2026)",
    quote: "We chose the Blush Rose Garden template and customized the colors to match our floral theme. The countdown timer on the home screen looked absolutely premium!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    initials: "BM",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-muted/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight text-foreground">
            Loved by <span className="text-gradient-gold">Couples</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Read stories from real brides and grooms who shared their special day using our platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-card border border-border h-full shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <CardContent className="p-8 space-y-6 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-500" />
                      ))}
                    </div>
                    <div className="relative">
                      <Quote className="absolute -top-2 -left-2 h-8 w-8 text-amber-500/10 -z-10" />
                      <p className="text-muted-foreground text-sm font-light leading-relaxed italic">
                        &ldquo;{test.quote}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 pt-6 border-t border-border mt-auto">
                    <Avatar className="h-10 w-10 border border-amber-200">
                      <AvatarImage src={test.avatar} alt={test.name} />
                      <AvatarFallback>{test.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{test.name}</h4>
                      <p className="text-xs text-muted-foreground font-light">{test.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
