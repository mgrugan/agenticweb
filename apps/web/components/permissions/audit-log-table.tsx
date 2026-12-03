"use client";

import type { AuditLogDTO } from "@iae/shared-types";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/ui/data-table";
import { JsonViewer } from "@/components/ui/json-viewer";
import { EmptyState } from "@/components/ui/states";
import { formatDateTime } from "@/lib/format";

function outcomeTone(o: string) {
  if (/success|ok|allow|approved/i.test(o)) return "success" as const;
  if (/deny|denied|fail|error|reject/i.test(o)) return "danger" as const;
  return "neutral" as const;
}

const COLUMNS: Column<AuditLogDTO>[] = [
  { id: "at", header: "Time", cell: (l) => <span className="font-mono text-xs text-muted-foreground">{formatDateTime(l.createdAt)}</span>, sortValue: (l) => l.createdAt },
  { id: "actor", header: "Actor", cell: (l) => <span className="font-mono text-xs">{l.actor}</span>, sortValue: (l) => l.actor },
  { id: "action", header: "Action", cell: (l) => <span className="font-mono text-xs text-foreground">{l.action}</span>, sortValue: (l) => l.action },
  { id: "resource", header: "Resource", cell: (l) => <span className="block max-w-64 truncate font-mono text-xs text-muted-foreground">{l.resource}</span>, hideBelow: "md" },
  { id: "outcome", header: "Outcome", cell: (l) => <Badge tone={outcomeTone(l.outcome)}>{l.outcome}</Badge> },
];

export function AuditLogTable({ logs, loading }: { logs: AuditLogDTO[] | undefined; loading?: boolean }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <DataTable
      columns={COLUMNS}
      rows={logs}
      loading={loading}
      rowKey={(l) => l.id}
      onRowClick={(l) => setExpanded((e) => (e === l.id ? null : l.id))}
      expandedKey={expanded}
      renderExpanded={(l) => <JsonViewer value={l.details} title="details" defaultDepth={2} maxHeightClass="max-h-60" />}
      empty={<EmptyState compact title="No audit events yet" />}
    />
  );
}
