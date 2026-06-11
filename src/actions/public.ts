"use server";

import { createClient } from "@/lib/supabase/server";
import { RSVPFormData, GuestMessageFormData } from "@/types";
import { revalidatePath } from "next/cache";

export async function submitRSVP(siteId: string, data: RSVPFormData) {
  const supabase = await createClient();

  const { error } = await supabase.from("site_rsvp").insert({
    site_id: siteId,
    guest_name: data.guest_name,
    guest_email: data.guest_email || null,
    guest_phone: data.guest_phone || null,
    status: data.status,
    number_of_guests: data.number_of_guests,
    dietary_requirements: data.dietary_requirements || null,
    message: data.message || null,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath(`/w/[slug]`, "layout");
  return { success: true, message: "Thank you! Your RSVP reply has been submitted." };
}

export async function submitGuestMessage(siteId: string, data: GuestMessageFormData) {
  const supabase = await createClient();

  const { error } = await supabase.from("guest_messages").insert({
    site_id: siteId,
    guest_name: data.guest_name,
    message: data.message,
    is_approved: true, // auto-approve for speed/simplicity
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath(`/w/[slug]`, "layout");
  return { success: true, message: "Thank you for your blessings!" };
}

export async function trackPageView(siteId: string, path: string, referrer: string | null) {
  const supabase = await createClient();
  
  // Track page view record
  await supabase.from("analytics").insert({
    site_id: siteId,
    page_path: path,
    referrer: referrer || null,
  });

  return { success: true };
}
