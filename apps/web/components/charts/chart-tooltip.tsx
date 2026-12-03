"use client";

import type { TooltipProps } from "recharts";
import { formatBucket } from "@/lib/format";
import { cn } from "@/lib/utils";

export type ValueFormatter = (v: number) => string;

const SWATCH: Record<string, string> = {
  "var(--chart-1)": "bg-chart-1",
  "var(--chart-2)": "bg-chart-2",
  "var(--chart-3)": "bg-chart-3",
  "var(--chart-4)": "bg-chart-4",
  "var(--chart-5)": "bg-chart-5",
  "var(--chart-6)": "bg-chart-6",
};

export function swatchClass(color: string | undefined): string {
  return (color && SWATCH[color]) ?? "bg-chart-1";
}

/** Tooltip content shared by every chart: token-styled, mono values. */
export function ChartTooltip({
  active,
  payload,
  label,
  valueFormatter,
  labelFormatter = (l) => formatBucket(String(l)),
}: TooltipProps<number, string> & { valueFormatter?: ValueFormatter; labelFormatter?: (l: unknown) => string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="min-w-36 rounded-md border border-border-strong bg-surface px-2.5 py-2 text-xs shadow-lg">
      <p className="mb-1.5 text-[11px] text-muted-foreground">{labelFormatter(label)}</p>
      <div className="flex flex-col gap-1">
        {payload.map((p, i) => {
          const raw = p.value as unknown;
          const display = Array.isArray(raw)
            ? raw.map((x) => (typeof x === "number" && valueFormatter ? valueFormatter(x) : String(x))).join(" – ")
            : typeof raw === "number"
              ? valueFormatter
                ? valueFormatter(raw)
                : raw.toLocaleString()
              : String(raw ?? "—");
          return (
            <div key={`${String(p.dataKey)}-${i}`} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className={cn("size-2 rounded-[2px]", swatchClass(p.color))} />
                {p.name}
              </span>
              <span className="font-mono tabular-nums text-foreground">{display}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const AXIS_PROPS = {
  tickLine: false,
  axisLine: false,
  fontSize: 10,
  tickMargin: 6,
} as const;
