import { createClient } from "@/lib/supabase/server";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { Plus, Globe, Users, Heart, Eye, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Dashboard Overview",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch wedding sites owned by this user
  const { data: sites } = await supabase
    .from("wedding_sites")
    .select("id, slug, status, bride_name, groom_name, wedding_date, created_at")
    .eq("user_id", user.id);

  const totalSites = sites?.length || 0;
  const publishedSites = sites?.filter((s) => s.status === "published").length || 0;

  // Fetch RSVPs count
  let rsvpCount = 0;
  let recentRSVPs: any[] = [];
  if (sites && sites.length > 0) {
    const siteIds = sites.map((s) => s.id);
    const { count } = await supabase
      .from("site_rsvp")
      .select("*", { count: "exact", head: true })
      .in("site_id", siteIds);
    rsvpCount = count || 0;

    const { data: rsvps } = await supabase
      .from("site_rsvp")
      .select("id, guest_name, status, number_of_guests, created_at, wedding_sites(bride_name, groom_name)")
      .in("site_id", siteIds)
      .order("created_at", { ascending: false })
      .limit(5);
    recentRSVPs = rsvps || [];
  }

  // Fetch Analytics visitors views (mocked fallback if empty)
  let visitorCount = 0;
  if (sites && sites.length > 0) {
    const siteIds = sites.map((s) => s.id);
    const { count } = await supabase
      .from("analytics")
      .select("*", { count: "exact", head: true })
      .in("site_id", siteIds);
    visitorCount = count || 0;
  }

  return (
    <div className="space-y-8 animate-fade-in select-none">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-playfair">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground text-sm font-light mt-1">
            Welcome back! Manage your websites, review guest replies and analytics.
          </p>
        </div>
        <Link href="/dashboard/templates">
          <Button className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold rounded-full px-6 shadow-md transition-all">
            <Plus className="mr-2 h-4 w-4" /> Create Website
          </Button>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Websites"
          value={totalSites}
          icon={Globe}
          description="Sites created in account"
        />
        <StatCard
          title="Published Websites"
          value={publishedSites}
          icon={Heart}
          description="Live and visible to guests"
          iconClassName="text-rose-600 bg-rose-50 dark:bg-rose-950/20"
        />
        <StatCard
          title="RSVP Responses"
          value={rsvpCount}
          icon={Users}
          description="Confirmed attendees"
          iconClassName="text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20"
        />
        <StatCard
          title="Total Visitors"
          value={visitorCount}
          icon={Eye}
          description="Cumulative page views"
          iconClassName="text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20"
        />
      </div>

      {/* Main Grid: Websites & RSVPs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Websites List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground font-playfair">My Websites</h2>
            <Link href="/dashboard/websites" className="text-xs text-amber-600 hover:text-amber-700 font-semibold flex items-center transition">
              View all <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </div>

          {totalSites === 0 ? (
            <Card className="border border-dashed border-border p-12 text-center flex flex-col items-center justify-center space-y-4">
              <div className="h-12 w-12 rounded-full bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center text-amber-600">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-base font-playfair">No websites yet</h3>
                <p className="text-xs text-muted-foreground font-light max-w-sm">
                  Get started by browsing our premium design templates and create your first wedding site.
                </p>
              </div>
              <Link href="/dashboard/templates">
                <Button variant="outline" className="border-border hover:bg-muted rounded-full">
                  Browse Templates
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {sites?.map((site) => (
                <Card key={site.id} className="bg-card border border-border shadow-sm p-5 hover:shadow-md transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-bold text-lg font-playfair">
                        {site.bride_name && site.groom_name
                          ? `${site.bride_name} & ${site.groom_name}`
                          : "Untitled Wedding"}
                      </h3>
                      <p className="text-xs text-muted-foreground font-light">
                        {site.wedding_date ? formatDate(site.wedding_date, "PPPP") : "No date set"}
                      </p>
                      <div className="flex items-center space-x-2 pt-1">
                        <Badge variant="outline" className={site.status === "published" ? "border-emerald-600 text-emerald-700 bg-emerald-50 dark:bg-emerald-950/20" : "text-muted-foreground"}>
                          {site.status}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground font-light">
                          Created {formatDate(site.created_at, "PP")}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link href={`/builder/${site.id}`}>
                        <Button variant="outline" size="sm" className="border-border hover:bg-muted font-semibold">
                          Edit
                        </Button>
                      </Link>
                      {site.status === "published" && (
                        <a href={`/w/${site.slug}`} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="secondary" className="font-semibold">
                            Visit Site
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Recent RSVPs */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-xl font-bold text-foreground font-playfair">Recent RSVPs</h2>
          
          {recentRSVPs.length === 0 ? (
            <Card className="border border-border p-8 text-center flex flex-col items-center justify-center space-y-3">
              <p className="text-xs text-muted-foreground font-light">
                No RSVP responses received yet. Once you publish your wedding site, guest replies will appear here.
              </p>
            </Card>
          ) : (
            <Card className="bg-card border border-border shadow-sm divide-y divide-border">
              {recentRSVPs.map((rsvp) => (
                <div key={rsvp.id} className="p-4 flex items-center justify-between gap-4 text-sm font-light">
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-foreground">{rsvp.guest_name}</h4>
                    <p className="text-xs text-muted-foreground font-light">
                      For site: {rsvp.wedding_sites?.bride_name} & {rsvp.wedding_sites?.groom_name}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {rsvp.number_of_guests} guest{rsvp.number_of_guests > 1 ? "s" : ""}
                    </p>
                  </div>
                  <Badge className={
                    rsvp.status === "attending"
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : rsvp.status === "maybe"
                      ? "bg-amber-600 hover:bg-amber-700 text-white"
                      : "bg-zinc-500 hover:bg-zinc-600 text-white"
                  }>
                    {rsvp.status}
                  </Badge>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
