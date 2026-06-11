import { Metadata } from "next";
import { absoluteUrl } from "./utils";

export function constructMetadata({
  title = "WeddingStory — Create Beautiful Wedding Websites",
  description = "Design and share your dream wedding website. Beautiful templates, easy customization, RSVP management, and more.",
  image = "/og-image.png",
  icons = "/favicon.ico",
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
  noIndex?: boolean;
} = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
      siteName: "WeddingStory",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
    icons,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
    ),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}

export function constructWeddingSiteMetadata({
  brideName,
  groomName,
  weddingDate,
  coverImage,
  slug,
}: {
  brideName: string;
  groomName: string;
  weddingDate?: string | null;
  coverImage?: string | null;
  slug: string;
}): Metadata {
  const title = `${brideName} & ${groomName}'s Wedding`;
  const description = weddingDate
    ? `Join us in celebrating the wedding of ${brideName} & ${groomName}. ${weddingDate}`
    : `Join us in celebrating the wedding of ${brideName} & ${groomName}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: coverImage ? [{ url: coverImage, width: 1200, height: 630 }] : [],
      type: "website",
      url: absoluteUrl(`/w/${slug}`),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: coverImage ? [coverImage] : [],
    },
  };
}
