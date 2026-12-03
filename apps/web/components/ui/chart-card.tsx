import { BarChart3 } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Card } from "./card";
import { Skeleton } from "./misc";
import { EmptyState } from "./states";

export interface ChartCardProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Headline number displayed above the plot. */
  value?: React.ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyTitle?: React.ReactNode;
  emptyDescription?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  heightClass?: string;
  children: React.ReactNode;
}

/** Card wrapper for every chart: title, optional headline value, loading & empty states. */
export function ChartCard({
  title,
  description,
  actions,
  value,
  loading,
  empty,
  emptyTitle = "No data yet",
  emptyDescription = "Run a discovery job or execute an action to populate this chart.",
  footer,
  className,
  heightClass = "h-52",
  children,
}: ChartCardProps) {
  return (
    <Card className={cn("flex min-w-0 flex-col", className)}>
      <div className="flex items-start justify-between gap-3 px-4 pt-3">
        <div className="min-w-0">
          <h3 className="truncate text-[13px] font-medium text-foreground">{title}</h3>
          {description ? <p className="mt-0.5 text-[11px] text-subtle-foreground">{description}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-1.5">{actions}</div> : null}
      </div>
      {value !== undefined ? <div className="px-4 pt-1 font-mono text-lg font-medium tabular-nums">{value}</div> : null}
      <div className={cn("relative mt-2 px-2 pb-3", heightClass)}>
        {loading ? (
          <Skeleton className="mx-2 h-full" />
        ) : empty ? (
          <EmptyState compact icon={BarChart3} title={emptyTitle} description={emptyDescription} className="h-full" />
        ) : (
          children
        )}
      </div>
      {footer ? <div className="border-t border-border px-4 py-2 text-[11px] text-muted-foreground">{footer}</div> : null}
    </Card>
  );
}
