"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX, Volume2, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MusicPlayerProps {
  url: string;
  autoplay: boolean;
}

export function MusicPlayer({ url, autoplay }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (url) {
      audioRef.current = new Audio(url);
      audioRef.current.loop = true;

      if (autoplay) {
        // Attempt autoplay (might be blocked by browser)
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Blocked, require user interaction
            setIsPlaying(false);
          });
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [url, autoplay]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!url) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 bg-white/80 dark:bg-black/70 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 p-2 rounded-full shadow-lg select-none">
      <Button
        variant="ghost"
        size="icon"
        onClick={togglePlay}
        className="h-9 w-9 rounded-full bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center shrink-0 shadow-sm"
      >
        {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white translate-x-0.5" />}
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={toggleMute}
        className="h-8 w-8 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </Button>

      {isPlaying && (
        <span className="text-[10px] text-amber-700 font-semibold px-2 animate-pulse hidden sm:inline">
          Playing Music
        </span>
      )}
    </div>
  );
}
export default MusicPlayer;
