"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { submitRSVP } from "@/actions/public";
import { toast } from "sonner";
import { Check } from "lucide-react";

const rsvpSchema = z.object({
  guest_name: z.string().min(2, { message: "Please enter your name." }),
  guest_email: z.string().email({ message: "Please enter a valid email." }).optional().or(z.literal("")),
  guest_phone: z.string().optional(),
  status: z.enum(["attending", "not_attending", "maybe"]),
  number_of_guests: z.number().min(1, { message: "Must be at least 1 guest." }),
  dietary_requirements: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof rsvpSchema>;

interface RSVPSectionProps {
  siteId: string;
  colors: {
    primary: string;
    background: string;
    text: string;
  };
}

export function RSVPSection({ siteId, colors }: RSVPSectionProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      status: "attending",
      number_of_guests: 1,
    },
  });

  const selectedStatus = watch("status");

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const result = await submitRSVP(siteId, data);
      if (result.success) {
        setIsSubmitted(true);
        toast.success(result.message);
      } else {
        toast.error(result.error || "Failed to submit RSVP.");
      }
    } catch {
      toast.error("Failed to submit RSVP reply.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-24 px-6 lg:px-8 bg-muted/20 text-center select-none">
        <div className="max-w-md mx-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-2xl shadow-md space-y-4 animate-fade-in">
          <div className="h-12 w-12 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <Check className="h-6 w-6" />
          </div>
          <h3 className="font-playfair text-2xl font-bold text-foreground">RSVP Confirmed!</h3>
          <p className="text-xs text-muted-foreground font-light leading-relaxed">
            Thank you! Your attendance response has been submitted to the wedding couple successfully.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 lg:px-8 bg-muted/20 select-none">
      <div className="max-w-lg mx-auto space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight" style={{ color: colors.primary }}>
            RSVP invitation
          </h2>
          <p className="text-muted-foreground font-light text-xs sm:text-sm">
            Please let us know if you can join our special celebration before November 10, 2026.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-2xl shadow-md space-y-5">
          {/* Guest Name */}
          <div className="space-y-1.5">
            <Label htmlFor="guest-n" className="text-xs text-foreground font-medium">Your Full Name</Label>
            <Input id="guest-n" type="text" {...register("guest_name")} placeholder="Your Name" className="border-border rounded-lg py-5 text-sm" disabled={isLoading} />
            {errors.guest_name && <p className="text-[10px] text-destructive">{errors.guest_name.message}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="guest-e" className="text-xs text-foreground font-medium">Email Address</Label>
            <Input id="guest-e" type="email" {...register("guest_email")} placeholder="name@example.com" className="border-border rounded-lg py-5 text-sm" disabled={isLoading} />
            {errors.guest_email && <p className="text-[10px] text-destructive">{errors.guest_email.message}</p>}
          </div>

          {/* Status radio selection */}
          <div className="space-y-2">
            <Label className="text-xs text-foreground font-medium">Will you attend?</Label>
            <RadioGroup
              defaultValue="attending"
              onValueChange={(val) => setValue("status", val as any)}
              className="flex space-x-4 pt-1"
              disabled={isLoading}
            >
              <div className="flex items-center space-x-1.5 text-sm">
                <RadioGroupItem value="attending" id="att" />
                <Label htmlFor="att" className="font-light">Attending</Label>
              </div>
              <div className="flex items-center space-x-1.5 text-sm">
                <RadioGroupItem value="maybe" id="may" />
                <Label htmlFor="may" className="font-light">Maybe</Label>
              </div>
              <div className="flex items-center space-x-1.5 text-sm">
                <RadioGroupItem value="not_attending" id="not" />
                <Label htmlFor="not" className="font-light">Declines</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Number of guests */}
          {selectedStatus !== "not_attending" && (
            <div className="space-y-1.5 animate-fade-in">
              <Label htmlFor="guest-c" className="text-xs text-foreground font-medium">Number of Guests (Including you)</Label>
              <Input id="guest-c" type="number" {...register("number_of_guests", { valueAsNumber: true })} min={1} max={10} className="border-border rounded-lg py-5 text-sm" disabled={isLoading} />
              {errors.number_of_guests && <p className="text-[10px] text-destructive">{errors.number_of_guests.message}</p>}
            </div>
          )}

          {/* Dietary options */}
          {selectedStatus !== "not_attending" && (
            <div className="space-y-1.5 animate-fade-in">
              <Label htmlFor="diet" className="text-xs text-foreground font-medium">Dietary Requirements (Optional)</Label>
              <Input id="diet" type="text" {...register("dietary_requirements")} placeholder="e.g. Vegetarian, Halal, Seafood allergies" className="border-border rounded-lg py-5 text-sm" disabled={isLoading} />
            </div>
          )}

          {/* Blessing Message */}
          <div className="space-y-1.5">
            <Label htmlFor="bless" className="text-xs text-foreground font-medium">Wishes & Message</Label>
            <Textarea id="bless" {...register("message")} placeholder="Congratulations on your wedding!" rows={4} className="border-border rounded-lg text-sm" disabled={isLoading} />
          </div>

          <Button type="submit" className="w-full bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold py-6 rounded-lg shadow-sm" disabled={isLoading}>
            {isLoading ? "Submitting response..." : "Send RSVP Reply"}
          </Button>
        </form>
      </div>
    </section>
  );
}
export default RSVPSection;
