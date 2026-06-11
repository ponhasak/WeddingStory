"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { BarChart3, Users, Eye, ArrowUpRight, CheckCircle2, XCircle, HelpCircle } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";

// Mock data for display
const visitorData = [
  { date: "Jun 05", views: 24, visitors: 18 },
  { date: "Jun 06", views: 45, visitors: 32 },
  { date: "Jun 07", views: 56, visitors: 40 },
  { date: "Jun 08", views: 78, visitors: 52 },
  { date: "Jun 09", views: 92, visitors: 68 },
  { date: "Jun 10", views: 120, visitors: 85 },
  { date: "Jun 11", views: 145, visitors: 110 },
];

const rsvpDistribution = [
  { name: "Attending", value: 48, color: "#10B981" },
  { name: "Maybe", value: 12, color: "#F59E0B" },
  { name: "Not Attending", value: 6, color: "#EF4444" },
];

const trafficSources = [
  { source: "Direct Link", count: 85, percentage: "45%" },
  { source: "Telegram", count: 62, percentage: "32%" },
  { source: "Facebook", count: 35, percentage: "18%" },
  { source: "Others", count: 10, percentage: "5%" },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 animate-fade-in select-none">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-playfair">
          Analytics & Reports
        </h1>
        <p className="text-muted-foreground text-sm font-light mt-1">
          Review traffic visitor counts and RSVP response distribution metrics.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Visitors"
          value="192"
          icon={Eye}
          description="+18% compared to yesterday"
        />
        <StatCard
          title="RSVP Confirmed"
          value="48"
          icon={CheckCircle2}
          description="Guests attending the wedding"
          iconClassName="text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20"
        />
        <StatCard
          title="Pending / Maybe"
          value="12"
          icon={HelpCircle}
          description="Guests who might attend"
          iconClassName="text-amber-600 bg-amber-50 dark:bg-amber-950/20"
        />
        <StatCard
          title="Total Declines"
          value="6"
          icon={XCircle}
          description="Guests unable to attend"
          iconClassName="text-rose-600 bg-rose-50 dark:bg-rose-950/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Visitors Chart */}
        <Card className="lg:col-span-8 bg-card border border-border shadow-sm">
          <CardHeader>
            <CardTitle className="font-playfair text-lg font-bold">Visitors Over Time</CardTitle>
            <CardDescription className="text-xs font-light">Daily page views and unique visitors</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={visitorData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C8A951" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#C8A951" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4A574" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#D4A574" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      borderColor: "hsl(var(--border))",
                      fontSize: 12,
                      fontFamily: "var(--font-poppins)",
                    }}
                  />
                  <Area type="monotone" dataKey="views" stroke="#C8A951" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" name="Page Views" />
                  <Area type="monotone" dataKey="visitors" stroke="#D4A574" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" name="Unique Visitors" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* RSVP Distribution */}
        <Card className="lg:col-span-4 bg-card border border-border shadow-sm flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="font-playfair text-lg font-bold">RSVP Distribution</CardTitle>
            <CardDescription className="text-xs font-light">Status of incoming RSVP replies</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center space-y-6 flex-1">
            <div className="h-[150px] w-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={rsvpDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {rsvpDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="w-full space-y-2 text-xs font-light">
              {rsvpDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-bold text-foreground">{item.value} guests</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Traffic Sources */}
      <Card className="bg-card border border-border shadow-sm">
        <CardHeader>
          <CardTitle className="font-playfair text-lg font-bold">Traffic Sources</CardTitle>
          <CardDescription className="text-xs font-light">Channels guests used to visit your site</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm font-light">
            {trafficSources.map((source) => (
              <div key={source.source} className="border border-border rounded-xl p-4 bg-muted/10 space-y-2">
                <p className="text-xs text-muted-foreground font-semibold uppercase">{source.source}</p>
                <div className="flex items-baseline justify-between">
                  <h4 className="text-2xl font-bold font-playfair">{source.count}</h4>
                  <span className="text-xs text-amber-700/80 font-bold">{source.percentage}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
