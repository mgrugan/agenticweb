import type { ComputeStatusDTO } from "@iae/shared-types";
import { DataTable, type Column } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/states";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

type QueueRow = { name: string } & ComputeStatusDTO["queues"][string];

function num(v: number, cls?: string) {
  return <span className={cn("font-mono text-xs tabular-nums", v === 0 && "text-subtle-foreground", cls)}>{formatNumber(v, { compact: true })}</span>;
}

const COLUMNS: Column<QueueRow>[] = [
  { id: "name", header: "Queue", cell: (q) => <span className="font-mono text-xs text-foreground">{q.name}</span> },
  { id: "waiting", header: "Waiting", align: "right", cell: (q) => num(q.waiting, q.waiting > 0 ? "text-warning" : undefined), sortValue: (q) => q.waiting },
  { id: "active", header: "Active", align: "right", cell: (q) => num(q.active, q.active > 0 ? "text-info" : undefined), sortValue: (q) => q.active },
  { id: "delayed", header: "Delayed", align: "right", cell: (q) => num(q.delayed), sortValue: (q) => q.delayed },
  { id: "failed", header: "Failed", align: "right", cell: (q) => num(q.failed, q.failed > 0 ? "text-danger" : undefined), sortValue: (q) => q.failed },
  { id: "completed", header: "Completed", align: "right", cell: (q) => num(q.completed), sortValue: (q) => q.completed },
];

export function QueueStats({ queues, redisConnected }: { queues: ComputeStatusDTO["queues"] | undefined; redisConnected?: boolean }) {
  const rows = queues ? Object.entries(queues).map(([name, s]) => ({ name, ...s })) : undefined;
  return (
    <DataTable
      columns={COLUMNS}
      rows={rows}
      rowKey={(q) => q.name}
      empty={
        <EmptyState
          compact
          title={redisConnected === false ? "Redis not connected" : "No queues"}
          description={redisConnected === false ? "Queue statistics are unavailable until Redis is reachable." : undefined}
        />
      }
    />
  );
}
