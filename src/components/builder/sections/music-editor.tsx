"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";

export function MusicEditor() {
  const { siteData, updateSiteData } = useBuilderStore();

  if (!siteData) return null;

  return (
    <div className="space-y-5 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Background Music</h3>
        <p className="text-xs text-zinc-400 font-light">
          Set up background romantic tracks playing when guests browse your page.
        </p>
      </div>

      <div className="space-y-5">
        {/* Toggle Enabled */}
        <div className="flex items-center justify-between p-3.5 bg-zinc-900 border border-zinc-800 rounded-xl">
          <div className="space-y-0.5 text-xs">
            <Label htmlFor="m-enable" className="font-semibold text-white">Enable Music</Label>
            <p className="text-zinc-500 font-light">Show floating music controls on invitation site</p>
          </div>
          <Switch
            id="m-enable"
            checked={siteData.music_enabled}
            onCheckedChange={(checked) => updateSiteData({ music_enabled: checked })}
          />
        </div>

        {/* Toggle Autoplay */}
        <div className="flex items-center justify-between p-3.5 bg-zinc-900 border border-zinc-800 rounded-xl">
          <div className="space-y-0.5 text-xs">
            <Label htmlFor="m-auto" className="font-semibold text-white">Autoplay Track</Label>
            <p className="text-zinc-500 font-light">Play sound automatically on entry</p>
          </div>
          <Switch
            id="m-auto"
            checked={siteData.music_autoplay}
            onCheckedChange={(checked) => updateSiteData({ music_autoplay: checked })}
          />
        </div>

        {/* Music URL */}
        {siteData.music_enabled && (
          <div className="space-y-1.5 animate-slide-down">
            <Label htmlFor="track-url" className="text-xs text-zinc-300 font-medium">MP3 File URL</Label>
            <Input
              id="track-url"
              type="text"
              placeholder="https://example.com/wedding-song.mp3"
              value={
                siteData.music && siteData.music.length > 0
                  ? siteData.music[0].file_url
                  : ""
              }
              onChange={(e) => {
                const url = e.target.value;
                const newMusicItem = {
                  id: siteData.music?.[0]?.id || Math.random().toString(36).substring(2, 9),
                  site_id: siteData.id,
                  title: "Background Track",
                  file_url: url,
                  is_active: true,
                  created_at: new Date().toISOString(),
                };
                updateSiteData({ music: [newMusicItem] });
              }}
              className="bg-zinc-900 border-zinc-800 focus:ring-amber-500 text-white rounded-lg text-xs"
            />
            <p className="text-[10px] text-zinc-500 font-light leading-normal">
              Paste a link to any public `.mp3` file (e.g. from Dropbox, Google Drive, or Unsplash audio).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
