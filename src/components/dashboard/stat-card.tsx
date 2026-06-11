import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  className?: string;
  iconClassName?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  description,
  className,
  iconClassName,
}: StatCardProps) {
  return (
    <Card className={cn("bg-card border border-border shadow-sm p-6 overflow-hidden relative group hover:shadow-md transition duration-300", className)}>
      <CardContent className="p-0 flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <h3 className="text-3xl font-bold tracking-tight text-foreground font-playfair">
            {value}
          </h3>
          {description && (
            <p className="text-xs text-muted-foreground font-light">
              {description}
            </p>
          )}
        </div>
        <div className={cn("h-12 w-12 rounded-lg bg-amber-50 dark:bg-amber-950/20 text-amber-600 flex items-center justify-center transition group-hover:scale-105 duration-300", iconClassName)}>
          <Icon className="h-6 w-6" />
        </div>
      </CardContent>
    </Card>
  );
}
