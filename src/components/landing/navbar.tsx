"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Heart, Menu, X, ArrowRight } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { profile } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Heart className="h-6 w-6 text-amber-600 fill-amber-600 animate-pulse" />
          <span className="text-xl font-bold tracking-tight text-gradient-gold font-playfair">
            WeddingStory
          </span>
        </Link>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/#templates"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition"
          >
            Templates
          </Link>
          <Link
            href="/#features"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition"
          >
            Features
          </Link>
          <Link
            href="/#pricing"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition"
          >
            Pricing
          </Link>
          <Link
            href="/#faq"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition"
          >
            FAQ
          </Link>
        </div>

        {/* Desktop Auth CTA */}
        <div className="hidden md:flex items-center space-x-4">
          {profile ? (
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white shadow-md rounded-full px-6 transition-all duration-300">
                Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition px-3 py-2"
              >
                Sign In
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white shadow-md rounded-full px-6 transition-all duration-300">
                  Start Free
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground focus:outline-none p-1"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg border-b border-border shadow-lg py-6 px-6 space-y-4 animate-slide-up">
          <Link
            href="/#templates"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-foreground/80 hover:text-foreground transition"
          >
            Templates
          </Link>
          <Link
            href="/#features"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-foreground/80 hover:text-foreground transition"
          >
            Features
          </Link>
          <Link
            href="/#pricing"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-foreground/80 hover:text-foreground transition"
          >
            Pricing
          </Link>
          <Link
            href="/#faq"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-foreground/80 hover:text-foreground transition"
          >
            FAQ
          </Link>
          <div className="pt-4 border-t border-border flex flex-col space-y-3">
            {profile ? (
              <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-amber-600 to-rose-500 text-white rounded-full py-6">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-center text-sm font-medium text-foreground/80 py-2"
                >
                  Sign In
                </Link>
                <Link href="/register" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-amber-600 to-rose-500 text-white rounded-full py-6">
                    Start Free
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
