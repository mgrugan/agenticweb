"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import Link from "next/link";
import { useComputeStatus, useHealth } from "@/hooks/use-platform";
import { formatUsd } from "@/lib/format";
import { cn } from "@/lib/utils";

type Level = "ok" | "degraded" | "down" | "loading";

const DOT: Record<Level, string> = {
  ok: "bg-success",
  degraded: "bg-warning",
  down: "bg-danger",
  loading: "bg-subtle-foreground animate-pulse",
};

const LABEL: Record<Level, string> = {
  ok: "All systems normal",
  degraded: "Degraded",
  down: "API unreachable",
  loading: "Checking…",
};

function truthy(v: boolean | string | undefined): boolean {
  return v === true || v === "ok" || v === "up" || v === "connected";
}

function Row({ label, ok, value }: { label: string; ok: boolean | null; value: string }) {
  return (
    <div className="flex items-center justify-between gap-6 py-1 text-xs">
      <span className="flex items-center gap-2 text-muted-foreground">
        <span className={cn("size-1.5 rounded-full", ok === null ? "bg-subtle-foreground" : ok ? "bg-success" : "bg-danger")} />
        {label}
      </span>
      <span className="font-mono text-foreground">{value}</span>
    </div>
  );
}

/** Topbar status indicator combining /health and /v1/compute/status. */
export function SystemStatus() {
  const health = useHealth();
  const compute = useComputeStatus();

  let level: Level = "loading";
  if (health.error) level = "down";
  else if (health.data) {
    const allOk = health.data.ok && truthy(health.data.db) && truthy(health.data.redis);
    const workersOk = compute.data ? compute.data.activeWorkers > 0 : true;
    level = allOk && workersOk ? "ok" : "degraded";
  }

  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger
        className="flex h-7 items-center gap-2 rounded-md px-2 text-xs text-muted-foreground hover:bg-surface-2 hover:text-foreground"
        aria-label={`System status: ${LABEL[level]}`}
      >
        <span className={cn("size-2 rounded-full", DOT[level])} />
        <span className="hidden lg:inline">{LABEL[level]}</span>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="end"
          sideOffset={6}
          className="z-50 w-64 rounded-md border border-border-strong bg-surface p-3 shadow-lg"
        >
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-subtle-foreground">System status</p>
          <Row label="API" ok={health.error ? false : health.data ? health.data.ok : null} value={health.error ? "down" : health.data ? "up" : "…"} />
          <Row label="Database" ok={health.data ? truthy(health.data.db) : null} value={health.data ? String(health.data.db) : "—"} />
          <Row label="Redis" ok={health.data ? truthy(health.data.redis) : null} value={health.data ? String(health.data.redis) : "—"} />
          <Row
            label="Workers"
            ok={compute.data ? compute.data.activeWorkers > 0 : null}
            value={compute.data ? `${compute.data.activeWorkers} active · ${compute.data.availableSlots} slots` : "—"}
          />
          <Row
            label="Spend today"
            ok={compute.data ? compute.data.budgets.spentTodayUsd <= compute.data.budgets.globalDailyUsd : null}
            value={compute.data ? `${formatUsd(compute.data.budgets.spentTodayUsd)} / ${formatUsd(compute.data.budgets.globalDailyUsd)}` : "—"}
          />
          <Link href="/compute" className="mt-2 block text-xs text-primary hover:underline">
            View compute infrastructure →
          </Link>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
