"use client";

import type { AnalyticsDTO } from "@iae/shared-types";
import { DataTable, type Column } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/states";
import { formatNumber, formatPercent, formatUsd } from "@/lib/format";

type Row = AnalyticsDTO["priorities"][number];

const COLUMNS: Column<Row>[] = [
  { id: "key", header: "Action", cell: (r) => <span className="font-mono text-xs text-foreground">{r.actionKey}</span> },
  {
    id: "score",
    header: "H(a)",
    align: "right",
    cell: (r) => <span className="font-mono text-xs font-medium text-primary">{formatNumber(r.score, { digits: 3 })}</span>,
    sortValue: (r) => r.score,
  },
  { id: "demand", header: "Demand", align: "right", cell: (r) => <span className="font-mono text-xs">{formatNumber(r.demand, { digits: 2 })}</span>, sortValue: (r) => r.demand },
  { id: "deltaP", header: "ΔP", align: "right", cell: (r) => <span className="font-mono text-xs">{formatPercent(r.deltaP)}</span>, sortValue: (r) => r.deltaP },
  { id: "value", header: "Value", align: "right", cell: (r) => <span className="font-mono text-xs">{formatUsd(r.value)}</span>, sortValue: (r) => r.value, hideBelow: "sm" },
  { id: "dc", header: "Discovery cost", align: "right", cell: (r) => <span className="font-mono text-xs text-muted-foreground">{formatUsd(r.discoveryCost)}</span>, hideBelow: "md" },
  { id: "mc", header: "Maint. cost", align: "right", cell: (r) => <span className="font-mono text-xs text-muted-foreground">{formatUsd(r.maintenanceCost)}</span>, hideBelow: "md" },
];

/** Discovery priority H(a) = demand · ΔP · value − discovery cost − maintenance cost. */
export function PriorityTable({ rows, loading }: { rows: Row[] | undefined; loading?: boolean }) {
  const sorted = rows ? [...rows].sort((a, b) => b.score - a.score) : undefined;
  return (
    <DataTable
      columns={COLUMNS}
      rows={sorted}
      loading={loading}
      rowKey={(r) => r.actionKey}
      empty={<EmptyState compact title="No priorities computed yet" />}
    />
  );
}
