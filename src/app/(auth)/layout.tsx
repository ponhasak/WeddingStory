import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background select-none">
      {/* Brand & Form Section */}
      <div className="col-span-1 lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 md:p-16 z-10 bg-background/80 backdrop-blur-md">
        <header className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-amber-600 fill-amber-600" />
            <span className="text-xl font-bold tracking-tight text-gradient-gold">
              WeddingStory
            </span>
          </Link>
        </header>

        <main className="flex-1 flex items-center justify-center my-8">
          {children}
        </main>

        <footer className="text-center lg:text-left text-xs text-muted-foreground">
          © {new Date().getFullYear()} WeddingStory. All rights reserved.
        </footer>
      </div>

      {/* Visual Presentation Sidebar */}
      <div className="hidden lg:block lg:col-span-7 relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200"
          alt="Premium wedding photo decoration background"
          fill
          priority
          sizes="(max-width: 1024px) 1px, 60vw"
          className="object-cover object-center opacity-85 scale-105 hover:scale-100 transition-transform duration-10000 ease-out"
        />
        
        {/* Floating details overlaying visual section */}
        <div className="absolute bottom-16 left-16 right-16 z-20 text-white space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <Heart className="h-4 w-4 text-rose-400 fill-rose-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-rose-100">
              SaaS Wedding Builder Platform
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold font-playfair leading-tight text-white tracking-wide">
            Design a Beautiful Story,<br />
            Shared Instantly.
          </h2>
          <p className="text-white/80 max-w-lg text-sm sm:text-base font-light leading-relaxed">
            Create premium wedding websites customized to your precise design style. Manage RSVPs, set up Cambodia bank QR payment gifts, stream background music, and keep guests informed.
          </p>
        </div>
      </div>
    </div>
  );
}
