import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Plus, Globe, Calendar, ExternalLink, Edit2, Trash2 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "My Wedding Websites",
};

export default async function WebsitesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: sites } = await supabase
    .from("wedding_sites")
    .select("*, templates(name)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8 animate-fade-in select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-playfair">
            My Websites
          </h1>
          <p className="text-muted-foreground text-sm font-light mt-1">
            Create, configure and manage all your digital wedding invitations.
          </p>
        </div>
        <Link href="/dashboard/templates">
          <Button className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold rounded-full px-6 shadow-md transition">
            <Plus className="mr-2 h-4 w-4" /> Create Website
          </Button>
        </Link>
      </div>

      {(!sites || sites.length === 0) ? (
        <Card className="border border-dashed border-border p-16 text-center max-w-xl mx-auto flex flex-col items-center justify-center space-y-4">
          <div className="h-12 w-12 rounded-full bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center text-amber-600">
            <Globe className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-base font-playfair">No websites yet</h3>
            <p className="text-xs text-muted-foreground font-light">
              You haven&apos;t created any wedding website invitations. Pick a template to get started!
            </p>
          </div>
          <Link href="/dashboard/templates">
            <Button variant="outline" className="border-border hover:bg-muted rounded-full">
              Browse Templates
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sites.map((site) => (
            <Card key={site.id} className="bg-card border border-border shadow-sm flex flex-col justify-between h-full group hover:shadow-md transition duration-200">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-xl font-bold font-playfair">
                      {site.bride_name && site.groom_name
                        ? `${site.bride_name} & ${site.groom_name}`
                        : "Untitled Wedding"}
                    </CardTitle>
                    <CardDescription className="text-xs font-light">
                      Template: {site.templates?.name || "Standard Layout"}
                    </CardDescription>
                  </div>
                  <Badge className={
                    site.status === "published"
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : site.status === "archived"
                      ? "bg-zinc-500 hover:bg-zinc-600 text-white"
                      : "bg-amber-600 hover:bg-amber-700 text-white"
                  }>
                    {site.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3 pb-6">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground font-light">
                  <Calendar className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>{site.wedding_date ? formatDate(site.wedding_date, "PPPP") : "No wedding date set"}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground font-light">
                  <Globe className="h-4 w-4 text-amber-600 shrink-0" />
                  <span className="truncate max-w-[280px]">
                    /w/{site.slug}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="border-t border-border pt-4 flex items-center justify-between gap-4">
                <Link href={`/builder/${site.id}`} className="flex-1">
                  <Button variant="outline" className="w-full border-border hover:bg-muted font-semibold">
                    <Edit2 className="mr-2 h-4 w-4" /> Edit builder
                  </Button>
                </Link>
                {site.status === "published" && (
                  <a href={`/w/${site.slug}`} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="secondary" className="w-full font-semibold">
                      <ExternalLink className="mr-2 h-4 w-4" /> Visit Site
                    </Button>
                  </a>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
