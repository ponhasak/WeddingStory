import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-100 select-none">
      {/* Admin Side Menu */}
      <AdminSidebar />

      {/* Workspace Panel */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <main className="flex-grow overflow-y-auto p-6 md:p-8 bg-zinc-900/10">
          <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
