"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldAlert,
  Users,
  Palette,
  ArrowLeft,
  BarChart3,
  CreditCard,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/actions/auth";
import { Button } from "@/components/ui/button";

const menuItems = [
  { name: "Overview", href: "/admin", icon: BarChart3 },
  { name: "Users Management", href: "/admin/users", icon: Users },
  { name: "Templates Listing", href: "/admin/templates", icon: Palette },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <aside className="w-64 bg-zinc-950 text-zinc-100 border-r border-zinc-850 h-screen flex flex-col justify-between shrink-0 z-30 select-none">
      <div className="p-6 space-y-8">
        <Link href="/" className="flex items-center space-x-2">
          <ShieldAlert className="h-6 w-6 text-rose-500 fill-rose-500/10" />
          <span className="font-bold text-lg font-playfair tracking-tight text-rose-500">
            Admin Portal
          </span>
        </Link>

        {/* Links */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3.5 py-3 rounded-lg text-sm font-medium transition-all group duration-250",
                  isActive
                    ? "bg-rose-700 text-white shadow-sm font-semibold"
                    : "hover:bg-zinc-900 text-zinc-400 hover:text-white"
                )}
              >
                <Icon className={cn("h-5 w-5 shrink-0", isActive ? "text-white" : "text-zinc-500 group-hover:text-white")} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Area */}
      <div className="p-4 border-t border-zinc-850 space-y-4">
        <Link href="/dashboard" className="w-full block">
          <Button variant="outline" className="w-full justify-start text-zinc-400 border-zinc-800 hover:bg-zinc-900 hover:text-white py-5">
            <ArrowLeft className="h-4 w-4 mr-2.5" /> Back to Dashboard
          </Button>
        </Link>
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start text-zinc-500 hover:text-rose-500 hover:bg-rose-500/5 py-5"
        >
          <LogOut className="h-4 w-4 mr-2.5" /> Sign Out
        </Button>
      </div>
    </aside>
  );
}
