"use client";

import { useAuth } from "@/providers/auth-provider";
import { signOut } from "@/actions/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Heart, CreditCard, Settings, LogOut, ShieldAlert } from "lucide-react";
import Link from "next/link";

export function DashboardTopBar() {
  const { profile } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-8 select-none z-20">
      {/* Left Area (mock context or breadcrumb placeholder) */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <span>Workspace</span>
        <span>/</span>
        <span className="text-foreground font-medium">Dashboard</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button className="h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-rose-500 rounded-full" />
        </button>

        {/* User Dropdown */}
        {profile && (
          <DropdownMenu>
            <DropdownMenuTrigger className="focus:outline-none">
              <div className="flex items-center space-x-2.5 cursor-pointer">
                <div className="h-9 w-9 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-900 font-bold text-sm select-none">
                  {profile.full_name ? profile.full_name[0].toUpperCase() : "U"}
                </div>
                <div className="hidden sm:block text-left">
                  <h4 className="text-xs font-semibold text-foreground leading-tight">
                    {profile.full_name || "User"}
                  </h4>
                  <p className="text-[10px] text-muted-foreground mt-0.5 capitalize font-light">
                    {profile.plan} Plan
                  </p>
                </div>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56 mt-2 bg-card border-border shadow-lg p-1.5">
              <DropdownMenuLabel className="font-semibold text-sm px-2.5 py-2">My Account</DropdownMenuLabel>
              <DropdownMenuSeparator className="border-border/60" />
              
              <DropdownMenuItem className="p-0.5">
                <Link href="/dashboard/settings" className="flex items-center space-x-2.5 w-full px-2.5 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/10 rounded-md transition">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem className="p-0.5">
                <Link href="/dashboard/billing" className="flex items-center space-x-2.5 w-full px-2.5 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted/10 rounded-md transition">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span>Billing & Plans</span>
                </Link>
              </DropdownMenuItem>

              {profile.role === "admin" && (
                <DropdownMenuItem className="p-0.5">
                  <Link href="/admin" className="flex items-center space-x-2.5 w-full px-2.5 py-2 text-sm text-rose-600 hover:text-rose-700 hover:bg-rose-50/10 rounded-md transition">
                    <ShieldAlert className="h-4 w-4" />
                    <span>Admin Panel</span>
                  </Link>
                </DropdownMenuItem>
              )}

              <DropdownMenuSeparator className="border-border/60" />
              
              <DropdownMenuItem className="p-0.5">
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2.5 w-full px-2.5 py-2 text-sm text-destructive hover:bg-destructive/5 rounded-md transition text-left"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
