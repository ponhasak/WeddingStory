import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import type { Template } from "@/types";

interface TemplateCardProps {
  template: Template;
}

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <Card className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
        <Image
          src={template.thumbnail_url || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600"}
          alt={template.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-104"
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

      <CardContent className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-foreground font-playfair">{template.name}</h3>
          <p className="text-muted-foreground text-sm font-light leading-relaxed">
            {template.description || "Beautiful, customizable digital wedding invitation layout."}
          </p>
        </div>

        <Link href={`/templates/${template.id}`} className="w-full pt-2">
          <Button variant="outline" className="w-full group/btn border-border hover:bg-muted py-5 rounded-lg transition-all duration-200">
            Preview Template <ArrowUpRight className="ml-2 h-4 w-4 opacity-70 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
