"use client";

import type { WorkflowVersionDTO } from "@iae/shared-types";
import { RotateCcw } from "lucide-react";
import { StatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { CopyableId } from "@/components/ui/copy-button";
import { DataTable, type Column } from "@/components/ui/data-table";
import { ReliabilityCell } from "@/components/ui/reliability";
import { EmptyState } from "@/components/ui/states";
import { formatRelativeTime, shortHash } from "@/lib/format";

export function WorkflowVersionsTable({
  versions,
  selectedId,
  onSelect,
  onActivate,
  activatingId,
}: {
  versions: WorkflowVersionDTO[];
  selectedId?: string | null;
  onSelect?: (v: WorkflowVersionDTO) => void;
  onActivate?: (v: WorkflowVersionDTO) => void;
  activatingId?: string | null;
}) {
  const columns: Column<WorkflowVersionDTO>[] = [
    {
      id: "version",
      header: "Version",
      cell: (v) => <span className="font-mono text-xs font-medium">v{v.version}</span>,
      sortValue: (v) => v.version,
    },
    { id: "status", header: "Status", cell: (v) => <StatusBadge status={v.status} /> },
    { id: "hash", header: "Hash", cell: (v) => <CopyableId value={v.hash} display={shortHash(v.hash)} /> },
    { id: "prod", header: "Production", cell: (v) => <ReliabilityCell r={v.production} label="Production" /> },
    { id: "sandbox", header: "Sandbox", cell: (v) => <ReliabilityCell r={v.sandbox} label="Sandbox" />, hideBelow: "md" },
    {
      id: "by",
      header: "Created by",
      cell: (v) => (
        <span className="text-xs text-muted-foreground">
          {v.createdBy}
          {v.approvedBy ? <span className="text-subtle-foreground"> · approved by {v.approvedBy}</span> : null}
        </span>
      ),
      hideBelow: "lg",
    },
    {
      id: "created",
      header: "Created",
      align: "right",
      cell: (v) => <span className="text-xs text-muted-foreground">{formatRelativeTime(v.createdAt)}</span>,
      hideBelow: "sm",
    },
  ];
  if (onActivate) {
    columns.push({
      id: "activate",
      header: "",
      align: "right",
      cell: (v) =>
        v.status === "active" ? null : (
          <Button
            size="xs"
            variant="outline"
            loading={activatingId === v.id}
            disabled={v.status === "rejected"}
            onClick={(e) => {
              e.stopPropagation();
              onActivate(v);
            }}
          >
            {activatingId !== v.id ? <RotateCcw /> : null}
            {v.status === "candidate" ? "Activate" : "Roll back"}
          </Button>
        ),
    });
  }
  const sorted = [...versions].sort((a, b) => b.version - a.version);
  return (
    <DataTable
      columns={columns}
      rows={sorted}
      rowKey={(v) => v.id}
      onRowClick={onSelect}
      selectedKey={selectedId ?? null}
      empty={<EmptyState compact title="No workflow versions" description="This action has not been compiled yet." />}
    />
  );
}
