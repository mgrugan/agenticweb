"use client";

import type { AnalyticsDTO } from "@iae/shared-types";
import { DataTable, type Column } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/states";
import { Tooltip } from "@/components/ui/tooltip";
import { formatNumber, formatUsd } from "@/lib/format";
import { cn } from "@/lib/utils";

type Row = AnalyticsDTO["amortization"][number];

const COLUMNS: Column<Row>[] = [
  { id: "key", header: "Action", cell: (r) => <span className="font-mono text-xs text-foreground">{r.actionKey}</span>, sortValue: (r) => r.actionKey },
  { id: "execs", header: "Executions", align: "right", cell: (r) => <span className="font-mono text-xs">{formatNumber(r.executions)}</span>, sortValue: (r) => r.executions },
  { id: "raw", header: "Raw agent cost", align: "right", cell: (r) => <span className="font-mono text-xs">{formatUsd(r.rawAgentCostUsd)}</span>, sortValue: (r) => r.rawAgentCostUsd },
  { id: "compiled", header: "Compiled cost", align: "right", cell: (r) => <span className="font-mono text-xs">{formatUsd(r.compiledExecutionCostUsd)}</span>, sortValue: (r) => r.compiledExecutionCostUsd },
  { id: "disc", header: "Discovery", align: "right", cell: (r) => <span className="font-mono text-xs text-muted-foreground">{formatUsd(r.discoveryCostUsd)}</span>, hideBelow: "md" },
  { id: "maint", header: "Maintenance", align: "right", cell: (r) => <span className="font-mono text-xs text-muted-foreground">{formatUsd(r.maintenanceCostUsd)}</span>, hideBelow: "lg" },
  {
    id: "savings",
    header: "Savings",
    align: "right",
    cell: (r) => <span className={cn("font-mono text-xs", r.savingsUsd > 0 ? "text-success" : r.savingsUsd < 0 ? "text-danger" : "")}>{formatUsd(r.savingsUsd)}</span>,
    sortValue: (r) => r.savingsUsd,
  },
  {
    id: "breakeven",
    header: "Break-even",
    align: "right",
    cell: (r) =>
      r.breakEvenExecutions === null ? (
        <Tooltip content="Compiled execution never becomes cheaper than the raw agent at current costs.">
          <span className="font-mono text-xs text-subtle-foreground">∞ / not reached</span>
        </Tooltip>
      ) : (
        <span className={cn("font-mono text-xs", r.executions >= r.breakEvenExecutions ? "text-success" : "text-foreground")}>
          {formatNumber(r.breakEvenExecutions, { digits: 0 })} execs
        </span>
      ),
    sortValue: (r) => r.breakEvenExecutions,
  },
];

export function AmortizationTable({ rows, loading }: { rows: Row[] | undefined; loading?: boolean }) {
  return (
    <DataTable
      columns={COLUMNS}
      rows={rows}
      loading={loading}
      rowKey={(r) => r.actionKey}
      empty={<EmptyState compact title="No amortization data yet" description="Appears once compiled actions have executions." />}
    />
  );
}
