"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SocialEditor() {
  const { siteData, updateSiteData } = useBuilderStore();

  if (!siteData) return null;

  const handleLinkChange = (key: string, value: string) => {
    updateSiteData({
      social_links: {
        ...(siteData.social_links || {}),
        [key]: value,
      },
    });
  };

  return (
    <div className="space-y-5 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Social Links</h3>
        <p className="text-xs text-zinc-400 font-light">
          Share your social profiles or couple hashtags with guests.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="fb" className="text-xs text-zinc-300 font-medium">Facebook Link</Label>
          <Input
            id="fb"
            type="text"
            placeholder="https://facebook.com/username"
            value={siteData.social_links?.facebook || ""}
            onChange={(e) => handleLinkChange("facebook", e.target.value)}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg text-xs"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="ig" className="text-xs text-zinc-300 font-medium">Instagram Link</Label>
          <Input
            id="ig"
            type="text"
            placeholder="https://instagram.com/username"
            value={siteData.social_links?.instagram || ""}
            onChange={(e) => handleLinkChange("instagram", e.target.value)}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg text-xs"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="tt" className="text-xs text-zinc-300 font-medium">TikTok Link</Label>
          <Input
            id="tt"
            type="text"
            placeholder="https://tiktok.com/@username"
            value={siteData.social_links?.tiktok || ""}
            onChange={(e) => handleLinkChange("tiktok", e.target.value)}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg text-xs"
          />
        </div>
      </div>
    </div>
  );
}
