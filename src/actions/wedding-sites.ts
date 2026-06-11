"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CreateWeddingSiteData, UpdateWeddingSiteData } from "@/types";
import { generateSlug } from "@/lib/utils";

export async function createWeddingSite(data: CreateWeddingSiteData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "You must be logged in to create a website." };
  }

  // Check limits for free plans
  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  if (profile?.plan === "free") {
    const { count } = await supabase
      .from("wedding_sites")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    if (count && count >= 1) {
      return {
        success: false,
        error: "Free plan is limited to 1 website. Please upgrade to Premium for unlimited sites.",
      };
    }
  }

  // Generate unique slug
  let slug = data.slug || generateSlug(`${data.bride_name}-${data.groom_name}`);
  
  // Verify slug uniqueness
  const { data: existingSite } = await supabase
    .from("wedding_sites")
    .select("id")
    .eq("slug", slug)
    .single();

  if (existingSite) {
    // Suffix a random short code to make it unique
    const randomSuffix = Math.random().toString(36).substring(2, 6);
    slug = `${slug}-${randomSuffix}`;
  }

  const { data: newSite, error } = await supabase
    .from("wedding_sites")
    .insert({
      user_id: user.id,
      template_id: data.template_id,
      slug,
      bride_name: data.bride_name,
      groom_name: data.groom_name,
      status: "draft",
    })
    .select("id")
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard/websites");
  return { success: true, siteId: newSite.id };
}

export async function updateWeddingSite(id: string, data: UpdateWeddingSiteData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("wedding_sites")
    .update({
      ...data,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath(`/builder/${id}`);
  revalidatePath("/dashboard/websites");
  return { success: true };
}

export async function publishWeddingSite(id: string, publish: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("wedding_sites")
    .update({
      status: publish ? "published" : "draft",
      published_at: publish ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath(`/builder/${id}`);
  revalidatePath("/dashboard/websites");
  return { success: true };
}

export async function deleteWeddingSite(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("wedding_sites").delete().eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/dashboard/websites");
  return { success: true };
}
