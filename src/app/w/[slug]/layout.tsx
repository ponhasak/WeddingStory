import type { ReactNode } from "react";

export default function WeddingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-background overflow-x-hidden antialiased">
      {children}
    </div>
  );
}
