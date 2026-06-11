"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CoupleEditor() {
  const { siteData, updateSiteData } = useBuilderStore();

  if (!siteData) return null;

  return (
    <div className="space-y-5 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Couple Details</h3>
        <p className="text-xs text-zinc-400 font-light">
          Set up names and select background visual styles.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="bride" className="text-xs text-zinc-300 font-medium">Bride Name</Label>
          <Input
            id="bride"
            type="text"
            value={siteData.bride_name}
            onChange={(e) => updateSiteData({ bride_name: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="groom" className="text-xs text-zinc-300 font-medium">Groom Name</Label>
          <Input
            id="groom"
            type="text"
            value={siteData.groom_name}
            onChange={(e) => updateSiteData({ groom_name: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="cover" className="text-xs text-zinc-300 font-medium">Cover Image URL</Label>
          <Input
            id="cover"
            type="text"
            placeholder="https://example.com/cover.jpg"
            value={siteData.cover_image_url || ""}
            onChange={(e) => updateSiteData({ cover_image_url: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="video" className="text-xs text-zinc-300 font-medium">Video Background URL (MP4)</Label>
          <Input
            id="video"
            type="text"
            placeholder="https://example.com/background.mp4"
            value={siteData.video_url || ""}
            onChange={(e) => updateSiteData({ video_url: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
