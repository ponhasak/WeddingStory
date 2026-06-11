"use client";

import { useBuilderStore } from "@/store/builder-store";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const colorPresets = [
  {
    name: "Luxury Gold",
    colors: {
      primary: "#C8A951",
      secondary: "#D4A574",
      accent: "#E8C4C4",
      background: "#FFFBF5",
      text: "#2D2D2D",
    },
  },
  {
    name: "Royal Navy & Gold",
    colors: {
      primary: "#1E3A8A",
      secondary: "#D4AF37",
      accent: "#F59E0B",
      background: "#0F172A",
      text: "#F8FAFC",
    },
  },
  {
    name: "Blush Pink & Rose",
    colors: {
      primary: "#DB2777",
      secondary: "#FDA4AF",
      accent: "#6B7280",
      background: "#FFF5F5",
      text: "#374151",
    },
  },
  {
    name: "Classic Emerald & Champagne",
    colors: {
      primary: "#065F46",
      secondary: "#E5D1B8",
      accent: "#991B1B",
      background: "#FCF9F5",
      text: "#1F2937",
    },
  },
];

const fontPairs = [
  { name: "Playfair Display / Poppins", heading: "Playfair Display", body: "Poppins" },
  { name: "Cinzel / Inter", heading: "Cinzel", body: "Inter" },
  { name: "Great Vibes / Roboto", heading: "Great Vibes", body: "Roboto" },
  { name: "Cormorant / Montserrat", heading: "Cormorant Garamond", body: "Montserrat" },
];

export function ThemeEditor() {
  const { siteData, updateSiteData } = useBuilderStore();

  if (!siteData) return null;

  const handleApplyPreset = (presetColors: typeof colorPresets[0]["colors"]) => {
    updateSiteData({ theme_colors: presetColors });
  };

  return (
    <div className="space-y-6 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Theme & Design</h3>
        <p className="text-xs text-zinc-400 font-light">
          Adjust color schemes and typography settings.
        </p>
      </div>

      <div className="space-y-5">
        {/* Presets List */}
        <div className="space-y-2">
          <Label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">Color Schemes</Label>
          <div className="grid grid-cols-1 gap-2.5">
            {colorPresets.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => handleApplyPreset(preset.colors)}
                className="w-full p-3 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-lg flex items-center justify-between text-left transition group"
              >
                <span className="text-xs font-semibold text-zinc-300 group-hover:text-white transition">{preset.name}</span>
                <div className="flex items-center space-x-1.5">
                  <span className="h-4.5 w-4.5 rounded-full border border-black/10" style={{ backgroundColor: preset.colors.primary }} />
                  <span className="h-4.5 w-4.5 rounded-full border border-black/10" style={{ backgroundColor: preset.colors.secondary }} />
                  <span className="h-4.5 w-4.5 rounded-full border border-black/10" style={{ backgroundColor: preset.colors.background }} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Font Families */}
        <div className="space-y-2 pt-2">
          <Label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">Typography Fonts</Label>
          <Select
            value={`${siteData.theme_fonts?.heading || "Playfair Display"}/${siteData.theme_fonts?.body || "Poppins"}`}
            onValueChange={(val) => {
              if (val) {
                const [heading, body] = val.split("/");
                updateSiteData({ theme_fonts: { heading, body } });
              }
            }}
          >
            <SelectTrigger className="bg-zinc-900 border-zinc-800 text-xs text-white">
              <SelectValue placeholder="Select font pairing" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
              {fontPairs.map((pair) => (
                <SelectItem key={pair.name} value={`${pair.heading}/${pair.body}`}>
                  {pair.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
