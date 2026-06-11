import { getTemplates } from "@/actions/templates";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Plus, Edit, Trash } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Admin Panel | Templates Listing",
};

export default async function AdminTemplatesPage() {
  const result = await getTemplates();

  if (!result.success || !result.data) {
    return (
      <div className="py-20 text-center text-zinc-500 font-light select-none">
        <ShieldAlert className="h-10 w-10 text-rose-500 mx-auto mb-4 animate-bounce" />
        <p>Failed to load templates. Access denied.</p>
      </div>
    );
  }

  const templates = result.data;

  return (
    <div className="space-y-8 animate-fade-in select-none text-zinc-200">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-playfair">
            Templates Management
          </h1>
          <p className="text-zinc-400 text-sm font-light mt-1">
            Browse, preview and edit all templates available in the marketplace registry.
          </p>
        </div>
        <Button className="bg-rose-700 hover:bg-rose-600 text-white font-semibold rounded-full px-6">
          <Plus className="mr-2 h-4 w-4" /> Add Template
        </Button>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table className="text-zinc-300">
            <TableHeader className="border-zinc-800 bg-zinc-950">
              <TableRow className="border-zinc-800">
                <TableHead className="text-zinc-400 font-semibold w-16">Preview</TableHead>
                <TableHead className="text-zinc-400 font-semibold">Template Name</TableHead>
                <TableHead className="text-zinc-400 font-semibold">Category</TableHead>
                <TableHead className="text-zinc-400 font-semibold">Type</TableHead>
                <TableHead className="text-zinc-400 font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {templates.map((template) => (
                <TableRow key={template.id} className="border-zinc-850 hover:bg-zinc-900/40">
                  <TableCell className="p-4">
                    <div className="relative h-10 w-10 rounded-md overflow-hidden bg-zinc-850 border border-zinc-800 shrink-0">
                      <Image
                        src={template.thumbnail_url || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=200"}
                        alt={template.name}
                        fill
                        className="object-cover animate-fade-in"
                        unoptimized
                      />
                    </div>
                  </TableCell>
                  <TableCell className="p-4">
                    <div>
                      <h4 className="font-bold text-white text-sm">{template.name}</h4>
                      <p className="text-xs text-zinc-550 font-light line-clamp-1 max-w-sm">{template.description}</p>
                    </div>
                  </TableCell>
                  <TableCell className="p-4 capitalize text-sm font-light">
                    {template.category}
                  </TableCell>
                  <TableCell className="p-4">
                    <Badge variant="outline" className={template.is_premium ? "border-amber-600 text-amber-500 bg-amber-950/20" : "border-zinc-700 text-zinc-400"}>
                      {template.is_premium ? "Premium" : "Free"}
                    </Badge>
                  </TableCell>
                  <TableCell className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white"><Edit className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-red-400"><Trash className="h-4 w-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
