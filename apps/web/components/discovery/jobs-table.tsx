"use client";

import type { DiscoveryJobDTO } from "@iae/shared-types";
import { Radar } from "lucide-react";
import { useRouter } from "next/navigation";
import { ProvenanceBadge, StatusBadge } from "@/components/ui/badges";
import { DataTable, type Column } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/states";
import { ProgressBar } from "@/components/ui/stats";
import { formatRelativeTime, formatUsd, shortId } from "@/lib/format";
import { statusTone } from "@/lib/status";

const COLUMNS: Column<DiscoveryJobDTO>[] = [
  { id: "id", header: "Job", cell: (j) => <span className="font-mono text-xs text-muted-foreground">{shortId(j.id)}</span> },
  { id: "service", header: "Service", cell: (j) => <span className="font-mono text-xs text-foreground">{j.serviceSlug}</span>, sortValue: (j) => j.serviceSlug },
  { id: "status", header: "Status", cell: (j) => <StatusBadge status={j.status} />, sortValue: (j) => j.status },
  {
    id: "progress",
    header: "Progress",
    cell: (j) => (
      <div className="flex w-36 items-center gap-2">
        <ProgressBar
          value={j.progress}
          max={j.progress > 1 ? 100 : 1}
          tone={statusTone(j.status) === "danger" ? "danger" : j.status === "completed" ? "success" : "primary"}
        />
        <span className="w-16 truncate font-mono text-[10px] text-subtle-foreground">{j.stage}</span>
      </div>
    ),
  },
  {
    id: "candidates",
    header: "Verified / found",
    align: "right",
    cell: (j) => (
      <span className="font-mono text-xs">
        {j.candidatesVerified}/{j.candidatesFound}
        <span className="text-subtle-foreground"> · {j.actionsPublished} pub</span>
      </span>
    ),
    hideBelow: "md",
  },
  {
    id: "cost",
    header: "Cost / budget",
    align: "right",
    cell: (j) => (
      <span className="font-mono text-xs">
        {formatUsd(j.costUsd)}
        <span className="text-subtle-foreground"> / {formatUsd(j.budgetUsd)}</span>
      </span>
    ),
    sortValue: (j) => j.costUsd,
    hideBelow: "sm",
  },
  { id: "provider", header: "Provider", cell: (j) => <ProvenanceBadge provenance={j.provenance} />, hideBelow: "lg" },
  {
    id: "created",
    header: "Created",
    align: "right",
    cell: (j) => <span className="text-xs text-muted-foreground">{formatRelativeTime(j.createdAt)}</span>,
    sortValue: (j) => j.createdAt,
    hideBelow: "sm",
  },
];

export function DiscoveryJobsTable({ jobs, loading }: { jobs: DiscoveryJobDTO[] | undefined; loading?: boolean }) {
  const router = useRouter();
  return (
    <DataTable
      columns={COLUMNS}
      rows={jobs}
      loading={loading}
      rowKey={(j) => j.id}
      onRowClick={(j) => router.push(`/discovery/${j.id}`)}
      empty={<EmptyState icon={Radar} title="No discovery jobs yet" description="Submit a job to start mapping a service's capabilities." />}
    />
  );
}
