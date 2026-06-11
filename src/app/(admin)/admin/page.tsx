import { getAdminStats } from "@/actions/admin";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Globe, CheckCircle2, BarChart3, Star, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Admin Panel | Overview",
};

export default async function AdminDashboardPage() {
  const result = await getAdminStats();

  if (!result.success || !result.data) {
    return (
      <div className="py-20 text-center text-zinc-500 font-light select-none">
        <ShieldAlert className="h-10 w-10 text-rose-500 mx-auto mb-4 animate-bounce" />
        <p>Failed to load admin stats. Access denied.</p>
      </div>
    );
  }

  const stats = result.data;

  return (
    <div className="space-y-8 animate-fade-in select-none text-zinc-200">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-playfair">
          Platform Overview
        </h1>
        <p className="text-zinc-400 text-sm font-light mt-1">
          Review overall SaaS metrics, user registrations, and template configurations.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-zinc-900 border-zinc-800 p-6 overflow-hidden relative group shadow hover:shadow-md transition duration-200">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Total Registrations</p>
              <h3 className="text-3xl font-bold tracking-tight text-white font-playfair">{stats.total_users}</h3>
            </div>
            <div className="h-12 w-12 rounded-lg bg-zinc-850 text-zinc-200 flex items-center justify-center">
              <Users className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6 overflow-hidden relative group shadow hover:shadow-md transition duration-200">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Wedding Websites</p>
              <h3 className="text-3xl font-bold tracking-tight text-white font-playfair">{stats.total_sites}</h3>
              <p className="text-[10px] text-emerald-400 font-medium">{stats.published_sites} Published sites</p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-zinc-850 text-zinc-200 flex items-center justify-center">
              <Globe className="h-6 w-6" />
            </div>
          </div>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 p-6 overflow-hidden relative group shadow hover:shadow-md transition duration-200">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Total Platform RSVPs</p>
              <h3 className="text-3xl font-bold tracking-tight text-white font-playfair">{stats.total_rsvps}</h3>
            </div>
            <div className="h-12 w-12 rounded-lg bg-zinc-850 text-zinc-200 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Details List */}
      <Card className="bg-zinc-900 border-zinc-800 p-6">
        <h3 className="text-lg font-bold font-playfair text-white mb-4">Platform Health Indicators</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-light text-zinc-450">
          <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-850 flex items-center justify-between">
            <span>Supabase Connection</span>
            <Badge className="bg-emerald-600 border-none font-semibold text-white">Online</Badge>
          </div>
          <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-850 flex items-center justify-between">
            <span>Stripe Webhooks</span>
            <Badge className="bg-emerald-600 border-none font-semibold text-white">Active</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}
