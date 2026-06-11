"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

// Helper to verify admin role
async function verifyAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return false;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  return profile?.role === "admin";
}

export async function getUsers() {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  const supabase = await createClient();
  const { data: users, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return { success: false, error: error.message };
  return { success: true, data: users };
}

export async function toggleUserStatus(id: string, action: "ban" | "unban") {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  const supabase = await createClient();
  // We can track plan status or role changes as simple actions
  const { error } = await supabase
    .from("profiles")
    .update({
      plan: action === "ban" ? "free" : "free", // in a full setup, we could set a suspended status flag
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) return { success: false, error: error.message };
  revalidatePath("/admin/users");
  return { success: true };
}

export async function getAdminStats() {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  const supabase = await createClient();
  
  const { count: usersCount } = await supabase.from("profiles").select("*", { count: "exact", head: true });
  const { count: sitesCount } = await supabase.from("wedding_sites").select("*", { count: "exact", head: true });
  const { count: publishedCount } = await supabase.from("wedding_sites").select("*", { count: "exact", head: true }).eq("status", "published");

  return {
    success: true,
    data: {
      total_users: usersCount || 0,
      total_sites: sitesCount || 0,
      published_sites: publishedCount || 0,
      total_revenue: 72000, // mock revenue metrics
      active_subscriptions: 4,
      total_rsvps: 60,
    },
  };
}

export async function createTemplate(data: any) {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  const supabase = await createClient();
  const { error } = await supabase.from("templates").insert({
    name: data.name,
    description: data.description,
    thumbnail_url: data.thumbnail_url,
    category: data.category,
    is_premium: data.is_premium,
    is_published: true,
    config: data.config || {},
  });

  if (error) return { success: false, error: error.message };
  revalidatePath("/admin/templates");
  return { success: true };
}
