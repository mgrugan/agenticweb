"use client";

import type { WorkerDTO } from "@iae/shared-types";
import { Cpu } from "lucide-react";
import { StatusBadge } from "@/components/ui/badges";
import { Badge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/states";
import { ProgressBar } from "@/components/ui/stats";
import { useNow } from "@/hooks/use-ui";
import { formatDuration, formatNumber, formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export function WorkersTable({ workers, loading }: { workers: WorkerDTO[] | undefined; loading?: boolean }) {
  const now = useNow(1000);
  const columns: Column<WorkerDTO>[] = [
    {
      id: "id",
      header: "Worker",
      cell: (w) => (
        <div className="min-w-0">
          <span className="block truncate font-mono text-xs text-foreground">{w.hostname}</span>
          <span className="block truncate font-mono text-[10px] text-subtle-foreground">{w.id}</span>
        </div>
      ),
      sortValue: (w) => w.hostname,
    },
    {
      id: "health",
      header: "Health",
      cell: (w) => (
        <Badge tone={w.healthy ? "success" : "danger"} dot>
          {w.healthy ? "healthy" : "unhealthy"}
        </Badge>
      ),
      sortValue: (w) => (w.healthy ? 1 : 0),
    },
    { id: "status", header: "Status", cell: (w) => <StatusBadge status={w.status} /> },
    {
      id: "load",
      header: "Active / concurrency",
      cell: (w) => (
        <div className="flex w-36 items-center gap-2">
          <ProgressBar value={w.activeJobs} max={Math.max(1, w.concurrency)} tone={w.activeJobs >= w.concurrency ? "warning" : "primary"} />
          <span className="font-mono text-xs tabular-nums">
            {w.activeJobs}/{w.concurrency}
          </span>
        </div>
      ),
      sortValue: (w) => w.activeJobs,
    },
    {
      id: "processed",
      header: "Processed",
      align: "right",
      cell: (w) => <span className="font-mono text-xs">{formatNumber(w.processedJobs, { compact: true })}</span>,
      sortValue: (w) => w.processedJobs,
      hideBelow: "sm",
    },
    {
      id: "failed",
      header: "Failed",
      align: "right",
      cell: (w) => <span className={cn("font-mono text-xs", w.failedJobs > 0 && "text-danger")}>{formatNumber(w.failedJobs)}</span>,
      sortValue: (w) => w.failedJobs,
      hideBelow: "sm",
    },
    {
      id: "heartbeat",
      header: "Heartbeat age",
      align: "right",
      cell: (w) => {
        const age = now - new Date(w.lastHeartbeatAt).getTime();
        return <span className={cn("font-mono text-xs", age > 30_000 ? "text-danger" : age > 10_000 ? "text-warning" : "text-foreground")}>{formatDuration(age)}</span>;
      },
      sortValue: (w) => w.lastHeartbeatAt,
    },
    {
      id: "uptime",
      header: "Started",
      align: "right",
      cell: (w) => <span className="text-xs text-muted-foreground">{formatRelativeTime(w.startedAt, now)}</span>,
      hideBelow: "lg",
    },
  ];
  return (
    <DataTable
      columns={columns}
      rows={workers}
      loading={loading}
      rowKey={(w) => w.id}
      empty={<EmptyState icon={Cpu} title="No workers registered" description="Start a worker (pnpm --filter @iae/worker dev) to process discovery and benchmark jobs." />}
    />
  );
}
