import { MetadataRoute } from "next";
import { createAdminClient } from "@/lib/supabase/admin";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // Default marketing paths
  const staticPaths = [
    "",
    "/login",
    "/register",
    "/forgot-password",
    "/templates",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  // Fetch all published wedding website slugs
  try {
    const supabase = createAdminClient();
    const { data: sites } = await supabase
      .from("wedding_sites")
      .select("slug, updated_at")
      .eq("status", "published");

    const dynamicPaths = (sites || []).map((site) => ({
      url: `${baseUrl}/w/${site.slug}`,
      lastModified: new Date(site.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    return [...staticPaths, ...dynamicPaths];
  } catch {
    return staticPaths;
  }
}
