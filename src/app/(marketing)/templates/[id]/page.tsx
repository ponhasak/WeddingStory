"use client";

import { useEffect, useState, use } from "react";
import { getTemplateById } from "@/actions/templates";
import { useAuth } from "@/providers/auth-provider";
import { createWeddingSite } from "@/actions/wedding-sites";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Monitor, Tablet, Smartphone, Sparkles, Check } from "lucide-react";
import type { Template } from "@/types";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TemplateDetailsPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const [template, setTemplate] = useState<Template | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [brideName, setBrideName] = useState("");
  const [groomName, setGroomName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const { profile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const fetchTemplate = async () => {
      setIsLoading(true);
      try {
        const result = await getTemplateById(id);
        if (result.success && result.data) {
          setTemplate(result.data as Template);
        } else {
          toast.error(result.error || "Failed to load template details.");
        }
      } catch {
        toast.error("An error occurred loading template details.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTemplate();
  }, [id]);

  const handleUseTemplate = () => {
    if (!profile) {
      // Redirect to login page
      toast.info("Please sign in or register to use templates.");
      router.push(`/login?redirect=/templates/${id}`);
      return;
    }
    setIsDialogOpen(true);
  };

  const handleCreateSite = async () => {
    if (!brideName.trim() || !groomName.trim()) {
      toast.error("Please fill in both names.");
      return;
    }

    setIsCreating(true);
    try {
      const result = await createWeddingSite({
        template_id: id,
        bride_name: brideName,
        groom_name: groomName,
      });

      if (result.success && result.siteId) {
        toast.success("Draft created!");
        setIsDialogOpen(false);
        router.push(`/builder/${result.siteId}`);
      } else {
        toast.error(result.error || "Failed to create website invitation.");
      }
    } catch {
      toast.error("An unexpected error occurred.");
    } finally {
      setIsCreating(false);
    }
  };

  const getWidthClass = () => {
    switch (device) {
      case "mobile":
        return "max-w-[375px] h-[550px]";
      case "tablet":
        return "max-w-[768px] h-[650px]";
      default:
        return "max-w-full h-[600px]";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-32 flex items-center justify-center">
        <p className="text-sm text-muted-foreground animate-pulse font-light">Loading template details...</p>
      </div>
    );
  }

  if (!template) {
    return (
      <div className="min-h-screen py-32 flex flex-col items-center justify-center space-y-4">
        <p className="text-muted-foreground font-light">Template not found.</p>
        <Link href="/templates">
          <Button variant="outline" className="rounded-full">Back to Templates</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-24 px-6 lg:px-8 bg-background select-none">
      <div className="max-w-7xl mx-auto space-y-8">
        <Link href="/templates" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Templates
        </Link>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Details Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="capitalize font-semibold">
                  {template.category}
                </Badge>
                {template.is_premium && (
                  <Badge className="bg-amber-600 border-none font-semibold text-white">
                    Premium
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold font-playfair tracking-tight text-foreground leading-tight">
                {template.name}
              </h1>
              <p className="text-muted-foreground text-sm font-light leading-relaxed">
                {template.description || "Customize names, stories, map addresses, ABA payment codes and count down events easily."}
              </p>
            </div>

            {/* Included Assets */}
            <div className="border-t border-border pt-6 space-y-3 text-sm font-light">
              <h4 className="font-bold text-foreground">Included Features:</h4>
              {[
                "Custom bride & groom intro headers",
                "Frictionless RSVP guest replies",
                "Timeline schedule blocks",
                "Cambodian ABA, ACLEDA, Wing payment gifts",
                "Background sound upload",
                "Dynamic countdown timer widgets",
              ].map((feat) => (
                <div key={feat} className="flex items-start space-x-2">
                  <Check className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{feat}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={handleUseTemplate}
              className="w-full bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold py-6 rounded-lg shadow-md transition"
            >
              Use This Template
            </Button>
          </div>

          {/* Simulated Preview Box */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between bg-muted border border-border p-2 rounded-xl">
              <span className="text-xs font-semibold text-muted-foreground px-2">Interactive Device Simulator</span>
              <div className="flex items-center space-x-1">
                <Button variant={device === "desktop" ? "secondary" : "ghost"} size="sm" onClick={() => setDevice("desktop")} className="h-8 rounded-lg px-3"><Monitor className="h-4 w-4" /></Button>
                <Button variant={device === "tablet" ? "secondary" : "ghost"} size="sm" onClick={() => setDevice("tablet")} className="h-8 rounded-lg px-3"><Tablet className="h-4 w-4" /></Button>
                <Button variant={device === "mobile" ? "secondary" : "ghost"} size="sm" onClick={() => setDevice("mobile")} className="h-8 rounded-lg px-3"><Smartphone className="h-4 w-4" /></Button>
              </div>
            </div>

            {/* Simulated Live View Box */}
            <div className="w-full flex justify-center">
              <div className={`w-full bg-background border border-border shadow-xl rounded-xl overflow-hidden transition-all duration-300 ${getWidthClass()}`}>
                <div className="h-8 w-full bg-zinc-100 dark:bg-zinc-900 border-b border-border flex items-center px-4">
                  <div className="flex space-x-1.5 shrink-0"><span className="w-2.5 h-2.5 bg-red-400 rounded-full" /><span className="w-2.5 h-2.5 bg-yellow-400 rounded-full" /><span className="w-2.5 h-2.5 bg-green-400 rounded-full" /></div>
                  <span className="text-[10px] text-muted-foreground font-medium select-none truncate ml-4">weddingstory.com/templates/{template.id}</span>
                </div>
                <div className="relative w-full h-[calc(100%-2rem)] overflow-hidden bg-zinc-100">
                  <Image src={template.thumbnail_url || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600"} alt="Template visual mockup" fill className="object-cover object-top" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Creation Modal Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-playfair text-xl font-bold">Start Your Wedding Invitation</DialogTitle>
            <DialogDescription className="text-xs font-light">Enter the bride and groom names to initialize your customized draft workspace.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="b-name" className="text-right font-medium">Bride Name</Label>
              <Input id="b-name" placeholder="Sophany" value={brideName} onChange={(e) => setBrideName(e.target.value)} className="col-span-3 border-border rounded-lg py-5" disabled={isCreating} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="g-name" className="text-right font-medium">Groom Name</Label>
              <Input id="g-name" placeholder="Raksmey" value={groomName} onChange={(e) => setGroomName(e.target.value)} className="col-span-3 border-border rounded-lg py-5" disabled={isCreating} />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleCreateSite} className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold w-full sm:w-auto py-5" disabled={isCreating}>
              {isCreating ? "Initializing workspace..." : "Create Wedding Website"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
