"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const freeFeatures = [
    "1 Active Wedding Website",
    "Access to Basic Templates",
    "Basic Text Customization",
    "Standard RSVP Form replies",
    "Mobile Responsive View",
    "Free sub-domain (`/w/username`)",
  ];

  const premiumFeatures = [
    "Unlimited Wedding Websites",
    "Access to Premium Templates",
    "Full Theme Colors & Typography Edit",
    "Rich RSVP Management with CSV export",
    "Cambodian QR Gift (ABA, ACLEDA, Wing)",
    "Custom MP3 Background Music upload",
    "Countdown Timer & Location map embeds",
    "Custom Domain mapping support",
    "Advanced Analytics & Visitor metrics",
    "Priority Support (Email & Chat)",
  ];

  return (
    <section id="pricing" className="py-24 px-6 lg:px-8 bg-background relative">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight text-foreground">
            Simple, Transparent <span className="text-gradient-gold">Pricing Plans</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Build for free and upgrade to Premium whenever you need advanced customizations, custom domains, or gift registries.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center space-x-3 bg-muted border border-border p-1 rounded-full">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all ${
                billingPeriod === "monthly"
                  ? "bg-background shadow text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all ${
                billingPeriod === "yearly"
                  ? "bg-background shadow text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Yearly billing (Save 20%)
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Free Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="border border-border/80 bg-card rounded-2xl p-8 flex flex-col justify-between shadow-sm space-y-8"
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold font-playfair text-foreground">Free Plan</h3>
                <p className="text-xs text-muted-foreground mt-1 font-light">
                  Perfect for basic wedding information sharing.
                </p>
              </div>
              <div className="flex items-baseline pt-2">
                <span className="text-5xl font-bold font-playfair text-foreground">$0</span>
                <span className="text-muted-foreground text-sm font-light ml-2">/ forever</span>
              </div>
              <div className="border-t border-border pt-6 space-y-4">
                {freeFeatures.map((feat) => (
                  <div key={feat} className="flex items-start space-x-3 text-sm font-light">
                    <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link href="/register" className="w-full">
              <Button variant="outline" className="w-full border-border hover:bg-muted py-6 rounded-lg font-semibold">
                Get Started Free
              </Button>
            </Link>
          </motion.div>

          {/* Premium Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="border-2 border-amber-600 bg-card rounded-2xl p-8 flex flex-col justify-between shadow-xl relative overflow-hidden space-y-8"
          >
            <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-600 to-rose-500 text-white text-[10px] font-bold tracking-wider uppercase px-4 py-1.5 rounded-bl-lg shadow-sm">
              Popular Choice
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold font-playfair text-foreground">Premium Plan</h3>
                <p className="text-xs text-amber-700/80 dark:text-amber-300 mt-1 font-semibold">
                  Unlock everything to create a premium experience.
                </p>
              </div>
              <div className="flex items-baseline pt-2">
                <span className="text-5xl font-bold font-playfair text-foreground">
                  {billingPeriod === "monthly" ? "$15" : "$12"}
                </span>
                <span className="text-muted-foreground text-sm font-light ml-2">/ month</span>
              </div>
              <div className="border-t border-border pt-6 space-y-4">
                {premiumFeatures.map((feat) => (
                  <div key={feat} className="flex items-start space-x-3 text-sm font-light">
                    <Check className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                    <span className="text-foreground font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link href="/register" className="w-full">
              <Button className="w-full bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white shadow-md py-6 rounded-lg font-semibold">
                Upgrade to Premium
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
