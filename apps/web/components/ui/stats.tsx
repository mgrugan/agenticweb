import type { LucideIcon } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./misc";
import { Tooltip } from "./tooltip";

export interface KpiTileProps {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon?: LucideIcon;
  hint?: string;
  loading?: boolean;
  tone?: "default" | "success" | "warning" | "danger";
  className?: string;
}

const TONE = {
  default: "text-foreground",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
} as const;

/** Compact metric tile for KPI rows. */
export function KpiTile({ label, value, sub, icon: Icon, hint, loading, tone = "default", className }: KpiTileProps) {
  const labelEl = (
    <span className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">
      {Icon ? <Icon className="size-3.5 shrink-0 text-subtle-foreground" /> : null}
      <span className={cn("truncate", hint && "cursor-help underline decoration-dotted decoration-subtle-foreground underline-offset-2")}>
        {label}
      </span>
    </span>
  );
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5 bg-surface px-4 py-3", className)}>
      {hint ? <Tooltip content={hint}>{labelEl}</Tooltip> : labelEl}
      {loading ? (
        <Skeleton className="h-6 w-20" />
      ) : (
        <span className={cn("truncate font-mono text-xl font-medium tabular-nums tracking-tight", TONE[tone])}>{value}</span>
      )}
      {sub ? <span className="truncate text-[11px] text-subtle-foreground">{sub}</span> : null}
    </div>
  );
}

/** Grid wrapper that draws hairline separators between KPI tiles. */
export function KpiGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3 lg:grid-cols-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Smaller label/value card for secondary stats. */
export function StatCard({
  label,
  value,
  sub,
  className,
  children,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1 rounded-lg border border-border bg-surface p-3", className)}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-base font-medium tabular-nums text-foreground">{value}</span>
      {sub ? <span className="text-[11px] text-subtle-foreground">{sub}</span> : null}
      {children}
    </div>
  );
}

/** Native <progress> styled via pseudo-elements (no inline styles). */
export function ProgressBar({
  value,
  max = 1,
  tone = "primary",
  className,
  label,
}: {
  value: number;
  max?: number;
  tone?: "primary" | "success" | "warning" | "danger";
  className?: string;
  label?: string;
}) {
  const tones = {
    primary: "[&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary",
    success: "[&::-webkit-progress-value]:bg-success [&::-moz-progress-bar]:bg-success",
    warning: "[&::-webkit-progress-value]:bg-warning [&::-moz-progress-bar]:bg-warning",
    danger: "[&::-webkit-progress-value]:bg-danger [&::-moz-progress-bar]:bg-danger",
  } as const;
  const v = Number.isFinite(value) ? Math.max(0, Math.min(value, max)) : 0;
  return (
    <progress
      value={v}
      max={max}
      aria-label={label}
      className={cn(
        "block h-1.5 w-full appearance-none overflow-hidden rounded-full border-0 bg-surface-2 [&::-webkit-progress-bar]:bg-surface-2 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:transition-all",
        tones[tone],
        className,
      )}
    />
  );
}

export interface StepperStep {
  id: string;
  label: string;
}

/** Horizontal stage stepper (current stage highlighted, completed stages checked). */
export function Stepper({
  steps,
  current,
  failed,
  className,
}: {
  steps: StepperStep[];
  current: string;
  failed?: boolean;
  className?: string;
}) {
  const idx = steps.findIndex((s) => s.id === current);
  return (
    <ol className={cn("flex w-full items-center gap-1 overflow-x-auto pb-1 scrollbar-thin", className)}>
      {steps.map((s, i) => {
        const done = i < idx || (current === "done" && i <= idx);
        const active = i === idx && current !== "done";
        return (
          <li key={s.id} className="flex min-w-0 flex-1 items-center gap-1">
            <div className="flex min-w-14 flex-1 flex-col gap-1.5">
              <div
                className={cn(
                  "h-1 rounded-full",
                  done ? "bg-primary" : active ? (failed ? "bg-danger" : "animate-pulse bg-primary/60") : "bg-surface-2",
                )}
              />
              <span
                className={cn(
                  "truncate font-mono text-[10px] uppercase tracking-wide",
                  done ? "text-foreground" : active ? (failed ? "text-danger" : "text-primary") : "text-subtle-foreground",
                )}
              >
                {s.label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
