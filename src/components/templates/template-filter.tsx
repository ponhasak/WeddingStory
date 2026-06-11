"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface TemplateFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

const categories = [
  { name: "All", value: "all" },
  { name: "Luxury", value: "luxury" },
  { name: "Modern", value: "modern" },
  { name: "Traditional", value: "traditional" },
  { name: "Floral", value: "floral" },
  { name: "Elegant", value: "elegant" },
  { name: "Minimal", value: "minimal" },
];

export function TemplateFilter({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}: TemplateFilterProps) {
  return (
    <div className="space-y-6 select-none border-b border-border pb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Selector */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition shrink-0 ${
                selectedCategory === cat.value
                  ? "bg-amber-600/90 text-white border-transparent"
                  : "bg-background text-muted-foreground border-border hover:bg-muted"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search Field */}
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-background border-border rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
