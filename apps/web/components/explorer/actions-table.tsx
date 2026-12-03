"use client";

import type { ActionDTO } from "@iae/shared-types";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { SideEffectBadge, StatusBadge } from "@/components/ui/badges";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { formatDuration, formatInterval, formatNumber, formatPercent, formatRelativeTime, formatUsd } from "@/lib/format";

export const ACTION_COLUMNS: Column<ActionDTO>[] = [
  {
    id: "key",
    header: "Action",
    cell: (a) => (
      <div className="min-w-0 max-w-72">
        <span className="block truncate font-mono text-xs text-foreground">{a.key}</span>
        <span className="block truncate text-[11px] text-subtle-foreground">{a.name}</span>
      </div>
    ),
    sortValue: (a) => a.key,
  },
  {
    id: "service",
    header: "Service",
    cell: (a) => <span className="font-mono text-xs text-muted-foreground">{a.serviceSlug}</span>,
    sortValue: (a) => a.serviceSlug,
    hideBelow: "md",
  },
  { id: "status", header: "Status", cell: (a) => <StatusBadge status={a.status} />, sortValue: (a) => a.status },
  { id: "side", header: "Side effect", cell: (a) => <SideEffectBadge sideEffect={a.sideEffect} />, hideBelow: "lg" },
  {
    id: "version",
    header: "Ver",
    align: "right",
    cell: (a) => <span className="font-mono text-xs">{a.currentVersion !== null ? `v${a.currentVersion}` : "—"}</span>,
    hideBelow: "lg",
  },
  {
    id: "execs",
    header: "Execs",
    align: "right",
    cell: (a) => <span className="font-mono text-xs">{formatNumber(a.executionCount, { compact: true })}</span>,
    sortValue: (a) => a.executionCount,
    hideBelow: "sm",
  },
  {
    id: "success",
    header: "Success",
    align: "right",
    cell: (a) => (
      <Tooltip content={`Production: ${a.production.successes}/${a.production.total} verified`}>
        <span className="font-mono text-xs">{formatPercent(a.production.successRate)}</span>
      </Tooltip>
    ),
    sortValue: (a) => a.production.successRate,
  },
  {
    id: "wilson",
    header: "Wilson CI",
    align: "right",
    cell: (a) => (
      <span className="font-mono text-xs text-muted-foreground">
        {formatInterval(a.production.wilsonLower, a.production.wilsonUpper)}
      </span>
    ),
    sortValue: (a) => a.production.wilsonLower,
    hideBelow: "md",
  },
  {
    id: "latency",
    header: "Avg lat.",
    align: "right",
    cell: (a) => <span className="font-mono text-xs">{formatDuration(a.avgLatencyMs)}</span>,
    sortValue: (a) => a.avgLatencyMs,
    hideBelow: "lg",
  },
  {
    id: "cost",
    header: "Avg cost",
    align: "right",
    cell: (a) => <span className="font-mono text-xs">{formatUsd(a.avgCostUsd)}</span>,
    sortValue: (a) => a.avgCostUsd,
    hideBelow: "lg",
  },
  {
    id: "validated",
    header: "Validated",
    align: "right",
    cell: (a) => <span className="text-xs text-muted-foreground">{formatRelativeTime(a.lastValidatedAt)}</span>,
    sortValue: (a) => a.lastValidatedAt,
    hideBelow: "xl",
  },
];

export function ActionsTable({
  rows,
  loading,
  empty,
  columns = ACTION_COLUMNS,
  onSelect,
}: {
  rows: ActionDTO[] | undefined;
  loading?: boolean;
  empty?: ReactNode;
  columns?: Column<ActionDTO>[];
  onSelect?: (a: ActionDTO) => void;
}) {
  const router = useRouter();
  return (
    <DataTable
      columns={columns}
      rows={rows}
      loading={loading}
      rowKey={(a) => a.id}
      onRowClick={onSelect ?? ((a) => router.push(`/actions/${encodeURIComponent(a.key)}`))}
      empty={empty}
    />
  );
}
