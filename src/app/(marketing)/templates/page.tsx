"use client";

import { useEffect, useState } from "react";
import { getTemplates } from "@/actions/templates";
import { TemplateCard } from "@/components/templates/template-card";
import { TemplateFilter } from "@/components/templates/template-filter";
import type { Template } from "@/types";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

export default function TemplatesMarketplace() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      setIsLoading(true);
      try {
        const result = await getTemplates();
        if (result.success && result.data) {
          setTemplates(result.data);
          setFilteredTemplates(result.data);
        } else {
          toast.error("Failed to load templates.");
        }
      } catch {
        toast.error("An error occurred loading templates.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  useEffect(() => {
    let result = templates;

    if (selectedCategory !== "all") {
      result = result.filter(
        (t) => t.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery.trim() !== "") {
      result = result.filter((t) =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTemplates(result);
  }, [selectedCategory, searchQuery, templates]);

  return (
    <div className="py-32 px-6 lg:px-8 select-none min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50/20 via-background to-background">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 rounded-full border border-amber-200/50">
            <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Premium Marketplace</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-playfair tracking-tight text-foreground">
            Wedding <span className="text-gradient-gold">Templates</span>
          </h1>
          <p className="text-muted-foreground font-light text-sm md:text-base">
            Browse our beautiful catalog of templates. Upgrade to premium to unlock customized styling, payment QR uploads, and custom domains.
          </p>
        </div>

        {/* Filters */}
        <TemplateFilter
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Templates Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl bg-muted animate-pulse border border-border" />
            ))}
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground font-light">
            No templates found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
