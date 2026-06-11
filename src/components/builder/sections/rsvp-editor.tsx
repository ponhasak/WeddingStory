"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function RsvpeEditor() {
  const { siteData, updateSiteData } = useBuilderStore();

  if (!siteData) return null;

  return (
    <div className="space-y-5 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">RSVP & Guest Book</h3>
        <p className="text-xs text-zinc-400 font-light">
          Set up guest interactions on your public page.
        </p>
      </div>

      <div className="space-y-5">
        {/* Toggle RSVP */}
        <div className="flex items-center justify-between p-3.5 bg-zinc-900 border border-zinc-800 rounded-xl">
          <div className="space-y-0.5 text-xs">
            <Label htmlFor="rsvp-active" className="font-semibold text-white">Enable RSVPs</Label>
            <p className="text-zinc-500 font-light">Let guests submit attendance reports</p>
          </div>
          <Switch
            id="rsvp-active"
            checked={siteData.rsvp_enabled}
            onCheckedChange={(checked) => updateSiteData({ rsvp_enabled: checked })}
          />
        </div>

        {/* Toggle Wish Wall */}
        <div className="flex items-center justify-between p-3.5 bg-zinc-900 border border-zinc-800 rounded-xl">
          <div className="space-y-0.5 text-xs">
            <Label htmlFor="wishes-active" className="font-semibold text-white">Enable Wishes Wall</Label>
            <p className="text-zinc-500 font-light">Show dynamic guest congratulations wishes</p>
          </div>
          <Switch
            id="wishes-active"
            checked={siteData.wishes_enabled}
            onCheckedChange={(checked) => updateSiteData({ wishes_enabled: checked })}
          />
        </div>
      </div>
    </div>
  );
}
export { RsvpeEditor as RSVPEditor };
