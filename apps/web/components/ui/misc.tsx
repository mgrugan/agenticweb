import * as React from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-surface-2", className)} {...props} />;
}

export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 items-center rounded border border-border-strong bg-surface-2 px-1 font-mono text-[10px] text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function Mono({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("font-mono text-xs tabular-nums", className)} {...props} />;
}

export function Separator({ className, vertical }: { className?: string; vertical?: boolean }) {
  return <div role="separator" className={cn(vertical ? "h-full w-px" : "h-px w-full", "bg-border", className)} />;
}

/** Definition list for key/value metadata blocks. */
export function KeyValueList({
  items,
  className,
  columns = 1,
}: {
  items: Array<{ label: React.ReactNode; value: React.ReactNode; mono?: boolean }>;
  className?: string;
  columns?: 1 | 2 | 3;
}) {
  return (
    <dl
      className={cn(
        "grid gap-x-6 gap-y-2.5",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {items.map((it, i) => (
        <div key={i} className="flex min-w-0 items-baseline justify-between gap-3 border-b border-border/60 pb-2">
          <dt className="shrink-0 text-xs text-muted-foreground">{it.label}</dt>
          <dd className={cn("min-w-0 truncate text-right text-[13px] text-foreground", it.mono && "font-mono text-xs")}>{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
