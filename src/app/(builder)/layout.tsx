import type { ReactNode } from "react";

export const metadata = {
  title: "Website Builder",
  description: "Customize and publish your digital wedding website invitation.",
};

export default function BuilderLayout({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-100 flex flex-col select-none">
      {children}
    </div>
  );
}
