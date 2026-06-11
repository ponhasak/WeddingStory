"use client";

import { useState } from "react";
import { useBuilderStore } from "@/store/builder-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Calendar } from "lucide-react";
import { toast } from "sonner";

export function EventsEditor() {
  const { siteData, addEvent, removeEvent } = useBuilderStore();
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");

  if (!siteData) return null;

  const handleAdd = () => {
    if (!title.trim() || !time.trim()) {
      toast.error("Please enter a title and time.");
      return;
    }

    addEvent({
      id: Math.random().toString(36).substring(2, 9),
      site_id: siteData.id,
      title: title.trim(),
      description: null,
      date: siteData.wedding_date || new Date().toISOString().split("T")[0],
      time: time,
      location: location.trim() || null,
      icon: "calendar",
      sort_order: (siteData.events?.length || 0) + 1,
      created_at: new Date().toISOString(),
    });

    setTitle("");
    setTime("");
    setLocation("");
    toast.success("Timeline event added!");
  };

  return (
    <div className="space-y-6 select-none">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-white">Event Timeline</h3>
        <p className="text-xs text-zinc-400 font-light">
          Set up the schedule of ceremonies and receptions for guests.
        </p>
      </div>

      {/* Add Form */}
      <div className="space-y-3 p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
        <div className="space-y-1.5">
          <Label htmlFor="evt-title" className="text-[11px] text-zinc-300 font-medium">Event Title</Label>
          <Input
            id="evt-title"
            type="text"
            placeholder="Holy Matrimony"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="evt-time" className="text-[11px] text-zinc-300 font-medium">Time</Label>
          <Input
            id="evt-time"
            type="text"
            placeholder="08:00 AM – 11:00 AM"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="evt-loc" className="text-[11px] text-zinc-300 font-medium">Location Venue</Label>
          <Input
            id="evt-loc"
            type="text"
            placeholder="Rosewood Grand Ballroom"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="bg-zinc-950 border-zinc-800 text-xs rounded-lg py-4 text-white"
          />
        </div>
        <Button onClick={handleAdd} size="sm" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold mt-1">
          <Plus className="h-4 w-4 mr-1.5" /> Add Event Card
        </Button>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-zinc-400">Timeline Events ({siteData.events?.length || 0})</h4>
        
        {(!siteData.events || siteData.events.length === 0) ? (
          <div className="text-center py-8 border border-dashed border-zinc-800 rounded-xl text-zinc-500 font-light text-xs">
            No events added.
          </div>
        ) : (
          <div className="space-y-3">
            {siteData.events.map((evt) => (
              <div key={evt.id} className="p-3.5 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-between gap-4">
                <div className="space-y-1 text-xs">
                  <h4 className="font-bold text-white text-sm">{evt.title}</h4>
                  <p className="text-zinc-400 font-light">{evt.time}</p>
                  {evt.location && <p className="text-zinc-500 font-light truncate max-w-[180px]">{evt.location}</p>}
                </div>
                <button
                  onClick={() => removeEvent(evt.id)}
                  className="text-zinc-500 hover:text-red-400 transition p-1"
                  title="Remove Event"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
