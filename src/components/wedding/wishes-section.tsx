"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitGuestMessage } from "@/actions/public";
import { toast } from "sonner";
import type { GuestMessage } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";

const wishSchema = z.object({
  guest_name: z.string().min(2, { message: "Please enter your name." }),
  message: z.string().min(5, { message: "Blessing wishes must be at least 5 characters." }),
});

type FormData = z.infer<typeof wishSchema>;

interface WishesSectionProps {
  siteId: string;
  wishes: GuestMessage[] | undefined;
  colors: {
    primary: string;
    background: string;
    text: string;
  };
}

export function WishesSection({ siteId, wishes, colors }: WishesSectionProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [localWishes, setLocalWishes] = useState<GuestMessage[]>(wishes || []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(wishSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const result = await submitGuestMessage(siteId, data);
      if (result.success) {
        toast.success(result.message);
        
        // Optimistically append new message for visual instant confirmation
        const newWish: GuestMessage = {
          id: Math.random().toString(),
          site_id: siteId,
          guest_name: data.guest_name,
          message: data.message,
          avatar_url: null,
          is_approved: true,
          created_at: new Date().toISOString(),
        };

        setLocalWishes([newWish, ...localWishes]);
        reset();
      } else {
        toast.error(result.error || "Failed to submit wishes.");
      }
    } catch {
      toast.error("Failed to post blessing message.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 px-6 lg:px-8 select-none" style={{ backgroundColor: colors.background, color: colors.text }}>
      <div className="max-w-4xl mx-auto space-y-12">
        <h2 className="text-3xl md:text-5xl font-bold font-playfair text-center tracking-tight" style={{ color: colors.primary }}>
          Wishes Wall
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Post Message Form */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-lg font-bold font-playfair text-foreground">Leave a Blessing</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="w-name" className="text-xs text-foreground font-medium">Your Name</Label>
                <Input id="w-name" type="text" {...register("guest_name")} placeholder="Your Name" className="border-border rounded-lg text-xs py-4" disabled={isLoading} />
                {errors.guest_name && <p className="text-[10px] text-destructive">{errors.guest_name.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="w-msg" className="text-xs text-foreground font-medium">Message Wishes</Label>
                <Textarea id="w-msg" {...register("message")} placeholder="Wishing you a lifetime of love and happiness!" rows={4} className="border-border rounded-lg text-xs" disabled={isLoading} />
                {errors.message && <p className="text-[10px] text-destructive">{errors.message.message}</p>}
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold py-5 text-xs rounded-lg" disabled={isLoading}>
                {isLoading ? "Posting wishes..." : "Post Wishes"}
              </Button>
            </form>
          </div>

          {/* Scrolling Wall */}
          <div className="md:col-span-7 space-y-4">
            <h3 className="text-lg font-bold font-playfair text-foreground">Wishes Wall ({localWishes.length})</h3>

            {localWishes.length === 0 ? (
              <div className="p-8 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl text-center text-xs text-zinc-400 font-light bg-muted/10">
                No wishes left yet. Be the first to congratulate the couple!
              </div>
            ) : (
              <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4 scrollbar-none">
                {localWishes.map((wish) => (
                  <Card key={wish.id} className="bg-white border border-zinc-200/80 shadow-sm rounded-xl hover:shadow transition">
                    <CardContent className="p-5 flex items-start gap-3 text-xs font-light">
                      <div className="h-8 w-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-100">
                        <Heart className="h-4 w-4 fill-amber-700/10" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <h4 className="font-bold text-foreground text-sm">{wish.guest_name}</h4>
                        <p className="text-muted-foreground leading-relaxed italic">&ldquo;{wish.message}&rdquo;</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
export default WishesSection;
