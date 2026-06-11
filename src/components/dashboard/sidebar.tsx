"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";
import { signOut } from "@/actions/auth";
import {
  Heart,
  LayoutDashboard,
  Globe,
  Palette,
  BarChart3,
  Settings,
  CreditCard,
  ShieldAlert,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Websites", href: "/dashboard/websites", icon: Globe },
  { name: "Templates", href: "/dashboard/templates", icon: Palette },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
  { name: "Billing & Plans", href: "/dashboard/billing", icon: CreditCard },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { profile } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <aside
      className={cn(
        "bg-sidebar text-sidebar-foreground border-r border-sidebar-border h-screen flex flex-col justify-between transition-all duration-300 z-30 select-none relative",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-6 -right-3 h-6 w-6 rounded-full border border-sidebar-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground shadow-sm hover:scale-105 transition"
      >
        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      {/* Header Logo */}
      <div className="p-6">
        <Link href="/" className="flex items-center space-x-2.5">
          <Heart className="h-6 w-6 text-amber-600 fill-amber-600 shrink-0" />
          {!isCollapsed && (
            <span className="font-bold text-lg tracking-tight text-gradient-gold font-playfair">
              WeddingStory
            </span>
          )}
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-grow px-4 space-y-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3.5 py-3 rounded-lg text-sm font-medium transition-all group duration-200",
                isActive
                  ? "bg-amber-600/90 text-white shadow-sm font-semibold"
                  : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sidebar-foreground/80"
              )}
            >
              <Icon className={cn("h-5 w-5 shrink-0", isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground")} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          );
        })}

        {/* Admin Section (If admin role) */}
        {profile?.role === "admin" && (
          <div className="pt-6 border-t border-sidebar-border/60 mt-6">
            {!isCollapsed && (
              <p className="px-4 text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-2">
                Admin Panel
              </p>
            )}
            <Link
              href="/admin"
              className={cn(
                "flex items-center space-x-3 px-3.5 py-3 rounded-lg text-sm font-medium transition-all group duration-200",
                pathname.startsWith("/admin")
                  ? "bg-rose-700 text-white shadow-sm font-semibold"
                  : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sidebar-foreground/80"
              )}
            >
              <ShieldAlert className={cn("h-5 w-5 shrink-0", pathname.startsWith("/admin") ? "text-white" : "text-rose-600/80 group-hover:text-rose-600")} />
              {!isCollapsed && <span>Admin Dashboard</span>}
            </Link>
          </div>
        )}
      </nav>

      {/* User Area & Signout */}
      <div className="p-4 border-t border-sidebar-border/60 space-y-4">
        {!isCollapsed && profile && (
          <div className="flex items-center space-x-3 px-2 py-1.5">
            <div className="h-9 w-9 rounded-full bg-amber-100 text-amber-900 border border-amber-200 flex items-center justify-center font-bold text-sm">
              {profile.full_name ? profile.full_name[0].toUpperCase() : "U"}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-semibold text-foreground leading-tight truncate">
                {profile.full_name || "User"}
              </h4>
              <Badge variant="outline" className={cn(
                "text-[9px] uppercase font-bold px-1.5 py-0 mt-0.5",
                profile.plan === "premium" ? "border-amber-600 text-amber-700 bg-amber-50" : "text-muted-foreground"
              )}>
                {profile.plan === "premium" ? "Premium" : "Free Plan"}
              </Badge>
            </div>
          </div>
        )}

        <Button
          onClick={handleLogout}
          variant="ghost"
          className={cn(
            "w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/5 py-5 px-3 rounded-lg transition",
            isCollapsed && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!isCollapsed && <span className="ml-3 font-semibold text-sm">Sign Out</span>}
        </Button>
      </div>
    </aside>
  );
}
