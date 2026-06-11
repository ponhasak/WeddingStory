"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function StoryEditor() {
  const { siteData, updateSiteData } = useBuilderStore();

  if (!siteData) return null;

  return (
    <div className="space-y-5 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Our Story</h3>
        <p className="text-xs text-zinc-400 font-light">
          Write a romantic introduction or tell guests how you met.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="story-text" className="text-xs text-zinc-300 font-medium">Love Story</Label>
          <Textarea
            id="story-text"
            rows={8}
            placeholder="From meeting in university to the romantic proposal..."
            value={siteData.story || ""}
            onChange={(e) => updateSiteData({ story: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg leading-relaxed font-light text-sm"
          />
        </div>
      </div>
    </div>
  );
}
