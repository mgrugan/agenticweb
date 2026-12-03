import type { ReliabilityDTO } from "@iae/shared-types";
import { formatInterval, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Tooltip } from "./tooltip";

/** Compact reliability readout: rate, n, and Wilson interval. */
export function ReliabilityCell({ r, label, className }: { r: ReliabilityDTO; label?: string; className?: string }) {
  return (
    <Tooltip
      content={`${label ? `${label}: ` : ""}${r.successes} verified · ${r.failures} failed · ${r.unknown} unknown (n=${r.total})`}
    >
      <span className={cn("inline-flex items-baseline gap-1.5 font-mono text-xs tabular-nums", className)}>
        <span className="text-foreground">{formatPercent(r.successRate)}</span>
        <span className="text-subtle-foreground">n={r.total}</span>
        <span className="text-muted-foreground">{formatInterval(r.wilsonLower, r.wilsonUpper)}</span>
      </span>
    </Tooltip>
  );
}

/** Side-by-side sandbox vs production reliability block. */
export function ReliabilityPair({ production, sandbox }: { production: ReliabilityDTO; sandbox: ReliabilityDTO }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border">
      {(
        [
          ["Production", production],
          ["Sandbox", sandbox],
        ] as const
      ).map(([label, r]) => (
        <div key={label} className="flex flex-col gap-1 bg-surface px-3 py-2.5">
          <span className="text-[11px] uppercase tracking-wide text-subtle-foreground">{label}</span>
          <span className="font-mono text-lg tabular-nums text-foreground">{formatPercent(r.successRate)}</span>
          <span className="font-mono text-[11px] text-muted-foreground">
            Wilson {formatInterval(r.wilsonLower, r.wilsonUpper)} · n={r.total}
          </span>
          <span className="font-mono text-[11px] text-subtle-foreground">
            {r.successes}✓ {r.failures}✗ {r.unknown}?
          </span>
        </div>
      ))}
    </div>
  );
}
