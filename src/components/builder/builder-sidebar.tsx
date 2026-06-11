"use client";

import { useBuilderStore } from "@/store/builder-store";
import type { BuilderSection } from "@/types";
import {
  Heart,
  Calendar,
  BookOpen,
  Image as ImageIcon,
  Clock,
  QrCode,
  Music,
  Palette,
  CheckSquare,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Editors
import { CoupleEditor } from "./sections/couple-editor";
import { DateLocationEditor } from "./sections/date-location-editor";
import { StoryEditor } from "./sections/story-editor";
import { GalleryEditor } from "./sections/gallery-editor";
import { EventsEditor } from "./sections/events-editor";
import { GiftEditor } from "./sections/gift-editor";
import { MusicEditor } from "./sections/music-editor";
import { ThemeEditor } from "./sections/theme-editor";
import { RSVPEditor } from "./sections/rsvp-editor";
import { SocialEditor } from "./sections/social-editor";

const tabItems = [
  { value: "couple" as BuilderSection, label: "Couple Details", icon: Heart },
  { value: "date-location" as BuilderSection, label: "Date & Venue", icon: Calendar },
  { value: "story" as BuilderSection, label: "Love Story", icon: BookOpen },
  { value: "gallery" as BuilderSection, label: "Photo Gallery", icon: ImageIcon },
  { value: "events" as BuilderSection, label: "Event Timeline", icon: Clock },
  { value: "gifts" as BuilderSection, label: "Gifts QR Codes", icon: QrCode },
  { value: "music" as BuilderSection, label: "Background Music", icon: Music },
  { value: "theme" as BuilderSection, label: "Theme & Design", icon: Palette },
  { value: "rsvp" as BuilderSection, label: "RSVP Settings", icon: CheckSquare },
  { value: "social" as BuilderSection, label: "Social Links", icon: Share2 },
];

export function BuilderSidebar() {
  const { activeSection, setActiveSection } = useBuilderStore();

  const renderActiveEditor = () => {
    switch (activeSection) {
      case "couple":
        return <CoupleEditor />;
      case "date-location":
        return <DateLocationEditor />;
      case "story":
        return <StoryEditor />;
      case "gallery":
        return <GalleryEditor />;
      case "events":
        return <EventsEditor />;
      case "gifts":
        return <GiftEditor />;
      case "music":
        return <MusicEditor />;
      case "theme":
        return <ThemeEditor />;
      case "rsvp":
        return <RSVPEditor />;
      case "social":
        return <SocialEditor />;
      default:
        return <CoupleEditor />;
    }
  };

  return (
    <div className="w-80 border-r border-zinc-800 bg-zinc-950 flex flex-row h-full overflow-hidden shrink-0">
      {/* Icon Navigation Bar (Leftmost part of sidebar) */}
      <div className="w-16 border-r border-zinc-905 bg-zinc-950 flex flex-col items-center py-4 space-y-4 shrink-0 overflow-y-auto scrollbar-none">
        {tabItems.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveSection(tab.value)}
              className={cn(
                "h-10 w-10 rounded-lg flex items-center justify-center transition-all",
                isActive
                  ? "bg-amber-600 text-white shadow"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900"
              )}
              title={tab.label}
            >
              <Icon className="h-5 w-5" />
            </button>
          );
        })}
      </div>

      {/* Editor Options Panel (Right part of sidebar) */}
      <div className="flex-grow p-5 overflow-y-auto bg-zinc-950/40">
        {renderActiveEditor()}
      </div>
    </div>
  );
}
