"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function DateLocationEditor() {
  const { siteData, updateSiteData } = useBuilderStore();

  if (!siteData) return null;

  return (
    <div className="space-y-5 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Date & Venue</h3>
        <p className="text-xs text-zinc-400 font-light">
          Set up when and where the ceremony will take place.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="date" className="text-xs text-zinc-300 font-medium">Wedding Date</Label>
          <Input
            id="date"
            type="date"
            value={siteData.wedding_date || ""}
            onChange={(e) => updateSiteData({ wedding_date: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg scheme-dark"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="venue" className="text-xs text-zinc-300 font-medium">Venue Name</Label>
          <Input
            id="venue"
            type="text"
            placeholder="Rosewood Grand Ballroom"
            value={siteData.venue_name || ""}
            onChange={(e) => updateSiteData({ venue_name: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="address" className="text-xs text-zinc-300 font-medium">Venue Address</Label>
          <Input
            id="address"
            type="text"
            placeholder="Vattanac Capital Tower, Phnom Penh"
            value={siteData.venue_address || ""}
            onChange={(e) => updateSiteData({ venue_address: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="map" className="text-xs text-zinc-300 font-medium">Google Maps Embed URL</Label>
          <Input
            id="map"
            type="text"
            placeholder="https://www.google.com/maps/embed?pb=..."
            value={siteData.venue_map_url || ""}
            onChange={(e) => updateSiteData({ venue_map_url: e.target.value })}
            className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg"
          />
          <p className="text-[10px] text-zinc-500 leading-normal font-light">
            Paste the iframe src URL from Google Maps share options.
          </p>
        </div>
      </div>
    </div>
  );
}
