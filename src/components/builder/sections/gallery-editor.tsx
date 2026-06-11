"use client";

import { useState } from "react";
import { useBuilderStore } from "@/store/builder-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

export function GalleryEditor() {
  const { siteData, addGalleryPhoto, removeGalleryPhoto } = useBuilderStore();
  const [photoUrl, setPhotoUrl] = useState("");
  const [caption, setCaption] = useState("");

  if (!siteData) return null;

  const handleAdd = () => {
    if (!photoUrl.trim()) {
      toast.error("Please enter a valid image URL.");
      return;
    }

    addGalleryPhoto({
      id: Math.random().toString(36).substring(2, 9),
      site_id: siteData.id,
      image_url: photoUrl,
      caption: caption.trim() || null,
      sort_order: (siteData.gallery?.length || 0) + 1,
      created_at: new Date().toISOString(),
    });

    setPhotoUrl("");
    setCaption("");
    toast.success("Photo added to draft gallery!");
  };

  return (
    <div className="space-y-6 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Photo Gallery</h3>
        <p className="text-xs text-zinc-400 font-light">
          Add images to show on your public wedding page grid.
        </p>
      </div>

      {/* Add Form */}
      <div className="space-y-3 p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
        <div className="space-y-1.5">
          <Label htmlFor="img" className="text-[11px] text-zinc-300 font-medium">Image URL</Label>
          <Input
            id="img"
            type="text"
            placeholder="https://images.unsplash.com/photo-..."
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cap" className="text-[11px] text-zinc-300 font-medium">Caption (Optional)</Label>
          <Input
            id="cap"
            type="text"
            placeholder="Proposal day"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white"
          />
        </div>
        <Button onClick={handleAdd} size="sm" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold mt-1">
          <Plus className="h-4 w-4 mr-1.5" /> Add to Gallery
        </Button>
      </div>

      {/* Gallery List */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-zinc-400">Current Photos ({siteData.gallery?.length || 0})</h4>
        
        {(!siteData.gallery || siteData.gallery.length === 0) ? (
          <div className="text-center py-8 border border-dashed border-zinc-800 rounded-xl text-zinc-500 font-light text-xs">
            No photos added yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {siteData.gallery.map((photo) => (
              <div key={photo.id} className="relative aspect-square rounded-lg border border-zinc-800 overflow-hidden bg-zinc-900 group">
                <Image
                  src={photo.image_url}
                  alt={photo.caption || "Gallery"}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                  <button
                    onClick={() => removeGalleryPhoto(photo.id)}
                    className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow transition"
                    title="Delete Image"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
