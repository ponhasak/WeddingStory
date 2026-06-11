"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useBuilderStore } from "@/store/builder-store";
import { publishWeddingSite, updateWeddingSite } from "@/actions/wedding-sites";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Save, Globe, Eye, Monitor, Tablet, Smartphone } from "lucide-react";
import { toast } from "sonner";

export function BuilderToolbar() {
  const {
    siteData,
    isSaving,
    isPublishing,
    hasUnsavedChanges,
    devicePreview,
    setSaving,
    setPublishing,
    setDevicePreview,
    setHasUnsavedChanges,
  } = useBuilderStore();

  const router = useRouter();

  const handleSave = async () => {
    if (!siteData) return;
    setSaving(true);
    try {
      const result = await updateWeddingSite(siteData.id, {
        bride_name: siteData.bride_name,
        groom_name: siteData.groom_name,
        wedding_date: siteData.wedding_date,
        venue_name: siteData.venue_name,
        venue_address: siteData.venue_address,
        venue_map_url: siteData.venue_map_url,
        story: siteData.story,
        story_sections: siteData.story_sections,
        cover_image_url: siteData.cover_image_url,
        video_url: siteData.video_url,
        theme_colors: siteData.theme_colors,
        theme_fonts: siteData.theme_fonts,
        social_links: siteData.social_links,
        rsvp_enabled: siteData.rsvp_enabled,
        wishes_enabled: siteData.wishes_enabled,
        music_enabled: siteData.music_enabled,
        music_autoplay: siteData.music_autoplay,
      });

      if (result.success) {
        toast.success("Draft changes saved!");
        setHasUnsavedChanges(false);
      } else {
        toast.error(result.error || "Failed to save draft.");
      }
    } catch {
      toast.error("Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!siteData) return;
    const nextPublishState = siteData.status !== "published";
    setPublishing(true);
    try {
      const result = await publishWeddingSite(siteData.id, nextPublishState);
      if (result.success) {
        useBuilderStore.setState((state) => ({
          siteData: state.siteData
            ? { ...state.siteData, status: nextPublishState ? "published" : "draft" }
            : null,
        }));
        toast.success(
          nextPublishState
            ? "Your wedding website is live!"
            : "Website unpublished successfully."
        );
      } else {
        toast.error(result.error || "Failed to alter publish state.");
      }
    } catch {
      toast.error("An error occurred publishing the website.");
    } finally {
      setPublishing(false);
    }
  };

  const isPublished = siteData?.status === "published";

  return (
    <header className="h-16 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6 z-20">
      {/* Left Back Controls */}
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/websites">
          <Button variant="ghost" size="icon" className="h-9 w-9 text-zinc-400 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="hidden sm:block text-left">
          <h2 className="text-sm font-bold text-white leading-tight">
            {siteData?.bride_name} & {siteData?.groom_name}
          </h2>
          <div className="flex items-center space-x-1.5 mt-0.5">
            <Badge variant="outline" className={isPublished ? "border-emerald-500 text-emerald-400 text-[9px] px-1 bg-emerald-950/20" : "text-zinc-400 border-zinc-700 text-[9px] px-1"}>
              {isPublished ? "Published" : "Draft"}
            </Badge>
            {hasUnsavedChanges && (
              <span className="text-[9px] text-amber-400 font-semibold animate-pulse">Unsaved changes</span>
            )}
          </div>
        </div>
      </div>

      {/* Center Device Viewport Selectors */}
      <div className="flex items-center space-x-1 bg-zinc-950 p-1 border border-zinc-800 rounded-lg">
        <Button
          variant={devicePreview === "desktop" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setDevicePreview("desktop")}
          className="h-8 rounded px-2.5 text-xs text-zinc-300 hover:text-white"
        >
          <Monitor className="h-4 w-4 mr-1.5" /> Desktop
        </Button>
        <Button
          variant={devicePreview === "tablet" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setDevicePreview("tablet")}
          className="h-8 rounded px-2.5 text-xs text-zinc-300 hover:text-white"
        >
          <Tablet className="h-4 w-4 mr-1.5" /> Tablet
        </Button>
        <Button
          variant={devicePreview === "mobile" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setDevicePreview("mobile")}
          className="h-8 rounded px-2.5 text-xs text-zinc-300 hover:text-white"
        >
          <Smartphone className="h-4 w-4 mr-1.5" /> Mobile
        </Button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {isPublished && siteData && (
          <a href={`/w/${siteData.slug}`} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="sm" className="h-9 text-zinc-300 hover:text-white border border-zinc-800">
              <Globe className="h-4 w-4 mr-1.5" /> Live Site
            </Button>
          </a>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={handleSave}
          disabled={isSaving}
          className="h-9 text-zinc-300 border-zinc-850 hover:bg-zinc-800 hover:text-white font-semibold"
        >
          <Save className="h-4 w-4 mr-1.5" /> {isSaving ? "Saving..." : "Save Draft"}
        </Button>
        <Button
          size="sm"
          onClick={handlePublish}
          disabled={isPublishing}
          className={isPublished ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold" : "bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold shadow-md shadow-amber-600/10"}
        >
          {isPublishing ? "Processing..." : isPublished ? "Unpublish" : "Publish Site"}
        </Button>
      </div>
    </header>
  );
}
