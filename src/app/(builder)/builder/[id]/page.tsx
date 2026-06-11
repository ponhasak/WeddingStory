import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { BuilderClient } from "@/components/builder/builder-client";
import type { WeddingSite } from "@/types";
import { use } from "react";

interface BuilderPageProps {
  params: Promise<{ id: string }>;
}

export const metadata = {
  title: "Website Builder | Workspace",
};

export default async function BuilderPage({ params }: BuilderPageProps) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Fetch wedding site details with all relations
  const { data: site, error } = await supabase
    .from("wedding_sites")
    .select("*, gallery:site_gallery(*), events:site_events(*), music:site_music(*), qr_codes:site_qr_codes(*)")
    .eq("id", id)
    .single();

  if (error || !site) {
    return redirect("/dashboard/websites");
  }

  // Security check: Verify that this site belongs to the logged in user
  if (site.user_id !== user.id) {
    return redirect("/dashboard/websites");
  }

  return <BuilderClient site={site as any} />;
}
