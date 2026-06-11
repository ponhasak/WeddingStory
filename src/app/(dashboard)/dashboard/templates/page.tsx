"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createWeddingSite } from "@/actions/wedding-sites";
import { toast } from "sonner";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

interface TemplateItem {
  id: string;
  name: string;
  description: string;
  thumbnail_url: string;
  category: string;
  is_premium: boolean;
}

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [brideName, setBrideName] = useState("");
  const [groomName, setGroomName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchTemplates = async () => {
      const { data } = await supabase
        .from("templates")
        .select("id, name, description, thumbnail_url, category, is_premium")
        .eq("is_published", true);

      if (data && data.length > 0) {
        setTemplates(data as TemplateItem[]);
      } else {
        // Fallback to static seed constants
        setTemplates([
          {
            id: "modern-minimalist",
            name: "Modern Minimalist",
            description: "Sleek sans-serif typography, fluid grids, and a contemporary aesthetic.",
            thumbnail_url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
            category: "modern",
            is_premium: false,
          },
          {
            id: "royal-gold-navy",
            name: "Royal Gold & Navy",
            description: "Deep navy backgrounds, royal gold accents, elegant borders, and classical serif fonts.",
            thumbnail_url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
            category: "luxury",
            is_premium: true,
          },
          {
            id: "pure-whitespace",
            name: "Pure Whitespace",
            description: "Quiet and elegant layout focusing on pure white backgrounds and charcoal typography.",
            thumbnail_url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600",
            category: "minimal",
            is_premium: false,
          },
          {
            id: "angkor-gold-heritage",
            name: "Angkor Gold Heritage",
            description: "Cultural layout decorated with Khmer ornaments, warm gold, and crimson.",
            thumbnail_url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=600",
            category: "traditional",
            is_premium: true,
          },
          {
            id: "blush-rose-garden",
            name: "Blush Rose Garden",
            description: "Soft romantic layouts decorated with watercolor floral and rose gold elements.",
            thumbnail_url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600",
            category: "floral",
            is_premium: false,
          },
          {
            id: "timeless-champagne",
            name: "Timeless Champagne",
            description: "Elegant gold-themed layout with soft ivory, champagne accents, and editorial design.",
            thumbnail_url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600",
            category: "elegant",
            is_premium: true,
          },
        ]);
      }
    };

    fetchTemplates();
  }, [supabase]);

  const handleSelectTemplate = (template: TemplateItem) => {
    setSelectedTemplate(template);
    setIsDialogOpen(true);
  };

  const handleCreate = async () => {
    if (!brideName.trim() || !groomName.trim()) {
      toast.error("Please fill in both names.");
      return;
    }

    if (!selectedTemplate) return;

    setIsLoading(true);
    try {
      const result = await createWeddingSite({
        template_id: selectedTemplate.id,
        bride_name: brideName,
        groom_name: groomName,
      });

      if (result.success && result.siteId) {
        toast.success("Wedding website created!");
        setIsDialogOpen(false);
        router.push(`/builder/${result.siteId}`);
      } else {
        toast.error(result.error || "Failed to create site.");
      }
    } catch {
      toast.error("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in select-none">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-playfair">
          Choose a Design Template
        </h1>
        <p className="text-muted-foreground text-sm font-light">
          Browse our beautiful layouts, select one, and enter details to begin styling.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <Card
            key={template.id}
            className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition flex flex-col h-full cursor-pointer"
            onClick={() => handleSelectTemplate(template)}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
              <Image
                src={template.thumbnail_url}
                alt={template.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-103"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge variant="secondary" className="bg-white/95 text-zinc-900 border-none capitalize font-semibold">
                  {template.category}
                </Badge>
                {template.is_premium && (
                  <Badge className="bg-amber-600 border-none font-semibold text-white">
                    Premium
                  </Badge>
                )}
              </div>
            </div>

            <CardContent className="p-5 flex-grow flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-foreground font-playfair">
                  {template.name}
                </h3>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">
                  {template.description}
                </p>
              </div>

              <Button className="w-full bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold py-5">
                Use Template
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Creation Modal Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-playfair text-xl font-bold">
              Let&apos;s start your Wedding Story
            </DialogTitle>
            <DialogDescription className="text-xs font-light">
              Enter the names of the Bride and Groom. We will create a workspace draft immediately.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="bride" className="text-right font-medium">
                Bride Name
              </Label>
              <Input
                id="bride"
                placeholder="Sophany"
                value={brideName}
                onChange={(e) => setBrideName(e.target.value)}
                className="col-span-3 border-border focus:ring-amber-500 rounded-lg py-5"
                disabled={isLoading}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="groom" className="text-right font-medium">
                Groom Name
              </Label>
              <Input
                id="groom"
                placeholder="Raksmey"
                value={groomName}
                onChange={(e) => setGroomName(e.target.value)}
                className="col-span-3 border-border focus:ring-amber-500 rounded-lg py-5"
                disabled={isLoading}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              onClick={handleCreate}
              className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold w-full sm:w-auto py-5"
              disabled={isLoading}
            >
              {isLoading ? "Creating draft..." : "Create Wedding Website"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
