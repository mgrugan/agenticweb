"use client";

import type { ExecutionDTO } from "@iae/shared-types";
import type { ReactNode } from "react";
import { EnvironmentBadge, StatusBadge } from "@/components/ui/badges";
import { DataTable, type Column } from "@/components/ui/data-table";
import { formatDuration, formatRelativeTime, formatUsd, humanize, shortId } from "@/lib/format";

export const EXECUTION_COLUMNS: Column<ExecutionDTO>[] = [
  { id: "id", header: "ID", cell: (e) => <span className="font-mono text-xs text-muted-foreground">{shortId(e.id)}</span> },
  { id: "action", header: "Action", cell: (e) => <span className="font-mono text-xs text-foreground">{e.actionKey}</span>, sortValue: (e) => e.actionKey },
  { id: "status", header: "Status", cell: (e) => <StatusBadge status={e.status} />, sortValue: (e) => e.status },
  { id: "strategy", header: "Strategy", cell: (e) => <span className="font-mono text-xs text-muted-foreground">{e.strategy}</span>, hideBelow: "md" },
  { id: "env", header: "Env", cell: (e) => <EnvironmentBadge environment={e.environment} />, hideBelow: "lg" },
  {
    id: "ver",
    header: "Ver",
    align: "right",
    cell: (e) => <span className="font-mono text-xs">{e.workflowVersion !== null ? `v${e.workflowVersion}` : "—"}</span>,
    hideBelow: "lg",
  },
  {
    id: "failure",
    header: "Failure",
    cell: (e) => (e.failureClass ? <span className="text-xs text-danger">{humanize(e.failureClass)}</span> : <span className="text-subtle-foreground">—</span>),
    hideBelow: "xl",
  },
  { id: "duration", header: "Duration", align: "right", cell: (e) => <span className="font-mono text-xs">{formatDuration(e.durationMs)}</span>, sortValue: (e) => e.durationMs, hideBelow: "sm" },
  { id: "cost", header: "Cost", align: "right", cell: (e) => <span className="font-mono text-xs">{formatUsd(e.costUsd)}</span>, sortValue: (e) => e.costUsd },
  {
    id: "created",
    header: "Created",
    align: "right",
    cell: (e) => <span className="text-xs text-muted-foreground">{formatRelativeTime(e.createdAt)}</span>,
    sortValue: (e) => e.createdAt,
    hideBelow: "sm",
  },
];

export function ExecutionsTable({
  rows,
  loading,
  onSelect,
  selectedId,
  empty,
  columns = EXECUTION_COLUMNS,
}: {
  rows: ExecutionDTO[] | undefined;
  loading?: boolean;
  onSelect?: (e: ExecutionDTO) => void;
  selectedId?: string | null;
  empty?: ReactNode;
  columns?: Column<ExecutionDTO>[];
}) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      loading={loading}
      rowKey={(e) => e.id}
      onRowClick={onSelect}
      selectedKey={selectedId ?? null}
      empty={empty}
    />
  );
}
