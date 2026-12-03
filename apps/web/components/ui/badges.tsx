import type { DataProvenance, SideEffect } from "@iae/shared-types";
import { Database, FlaskConical, Lock, PenLine, Radio, ShieldAlert, Sparkles, Eye } from "lucide-react";
import { LIVE_STATUSES, statusLabel, statusTone } from "@/lib/status";
import { cn } from "@/lib/utils";
import { Badge, type BadgeTone } from "./badge";
import { Tooltip } from "./tooltip";

export function StatusBadge({ status, className }: { status: string | null | undefined; className?: string }) {
  if (!status) return <span className="text-subtle-foreground">—</span>;
  const live = LIVE_STATUSES.has(status);
  return (
    <Badge tone={statusTone(status)} dot className={cn(live && "[&>span:first-child]:animate-pulse", className)}>
      {statusLabel(status)}
    </Badge>
  );
}

const SIDE_EFFECT: Record<SideEffect, { label: string; tone: BadgeTone; hint: string; icon: typeof Eye }> = {
  read: { label: "read", tone: "neutral", hint: "Read-only. Safe to retry.", icon: Eye },
  write_reversible: { label: "write · reversible", tone: "warning", hint: "Mutates state but can be undone.", icon: PenLine },
  write_irreversible: {
    label: "write · irreversible",
    tone: "danger",
    hint: "Irreversible. Never auto-retried or executed autonomously; requires approval.",
    icon: Lock,
  },
};

export function SideEffectBadge({ sideEffect }: { sideEffect: SideEffect | string | null | undefined }) {
  if (!sideEffect) return <span className="text-subtle-foreground">—</span>;
  const cfg = SIDE_EFFECT[sideEffect as SideEffect];
  if (!cfg) return <Badge tone="outline">{sideEffect}</Badge>;
  const Icon = cfg.icon;
  return (
    <Tooltip content={cfg.hint}>
      <Badge tone={cfg.tone}>
        <Icon />
        {cfg.label}
      </Badge>
    </Tooltip>
  );
}

const PROVENANCE: Record<DataProvenance, { label: string; tone: BadgeTone; hint: string; icon: typeof Eye }> = {
  live: { label: "live", tone: "success", hint: "Measured from real executions / model calls.", icon: Radio },
  deterministic: {
    label: "deterministic",
    tone: "info",
    hint: "Produced by the deterministic provider (no paid model API). Reproducible, not a live model measurement.",
    icon: FlaskConical,
  },
  seeded_demo: {
    label: "seeded demo",
    tone: "warning",
    hint: "Seeded demo data. Illustrative only — not a measurement.",
    icon: Database,
  },
};

export function ProvenanceBadge({ provenance, count }: { provenance: DataProvenance | string; count?: number }) {
  const cfg = PROVENANCE[provenance as DataProvenance];
  if (!cfg) {
    return (
      <Badge tone="outline">
        <Sparkles />
        {provenance}
        {count !== undefined ? <span className="font-mono">{count}</span> : null}
      </Badge>
    );
  }
  const Icon = cfg.icon;
  return (
    <Tooltip content={cfg.hint}>
      <Badge tone={cfg.tone}>
        <Icon />
        {cfg.label}
        {count !== undefined ? <span className="font-mono opacity-80">{count.toLocaleString()}</span> : null}
      </Badge>
    </Tooltip>
  );
}

/** Breakdown of how many records come from each provenance source. */
export function ProvenanceBreakdown({ breakdown, className }: { breakdown: Record<string, number>; className?: string }) {
  const entries = Object.entries(breakdown).filter(([, n]) => n > 0);
  if (entries.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {entries.map(([p, n]) => (
        <ProvenanceBadge key={p} provenance={p} count={n} />
      ))}
    </div>
  );
}

export function EnvironmentBadge({ environment }: { environment: string }) {
  return (
    <Badge tone={environment === "production" ? "primary" : "outline"} mono>
      {environment}
    </Badge>
  );
}

export function SensitiveBadge({ label = "approval required" }: { label?: string }) {
  return (
    <Badge tone="warning">
      <ShieldAlert />
      {label}
    </Badge>
  );
}
