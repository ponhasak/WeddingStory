"use client";

import { useEffect } from "react";
import { useBuilderStore } from "@/store/builder-store";
import { BuilderSidebar } from "@/components/builder/builder-sidebar";
import { BuilderPreview } from "@/components/builder/builder-preview";
import { BuilderToolbar } from "@/components/builder/builder-toolbar";
import type { WeddingSite } from "@/types";

interface BuilderClientProps {
  site: WeddingSite;
}

export function BuilderClient({ site }: BuilderClientProps) {
  const { setSiteData } = useBuilderStore();

  useEffect(() => {
    setSiteData(site);
  }, [site, setSiteData]);

  return (
    <div className="flex flex-col h-full w-full overflow-hidden select-none">
      {/* Top Controls Toolbar */}
      <BuilderToolbar />

      {/* Workspace Area split into Sidebar and Live Preview */}
      <div className="flex-1 flex flex-row h-[calc(100vh-4rem)] w-full overflow-hidden">
        {/* Left Side Controls Panels */}
        <BuilderSidebar />

        {/* Right Side Adaptive Simulator Preview */}
        <BuilderPreview />
      </div>
    </div>
  );
}
export default BuilderClient;
