import type { Metadata } from "next";
import { Playfair_Display, Poppins, Geist } from "next/font/google";
import { Providers } from "@/providers";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WeddingStory — Create Beautiful Wedding Websites",
    template: "%s | WeddingStory",
  },
  description:
    "Design and share your dream wedding website. Beautiful templates, easy customization, RSVP management, photo galleries, and more. Start free today.",
  keywords: [
    "wedding website",
    "wedding invitation",
    "wedding builder",
    "RSVP",
    "wedding template",
    "online wedding",
    "wedding planner",
  ],
  authors: [{ name: "WeddingStory" }],
  creator: "WeddingStory",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "WeddingStory",
    title: "WeddingStory — Create Beautiful Wedding Websites",
    description:
      "Design and share your dream wedding website. Beautiful templates, easy customization, RSVP management, and more.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WeddingStory - Wedding Website Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WeddingStory — Create Beautiful Wedding Websites",
    description:
      "Design and share your dream wedding website with beautiful templates.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body
        className={`${playfair.variable} ${poppins.variable} font-[family-name:var(--font-poppins)] antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
