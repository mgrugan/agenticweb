"use client";

import type { DiscoveryCandidateDTO } from "@iae/shared-types";
import { ChevronRight, ShieldAlert, Upload } from "lucide-react";
import { useState } from "react";
import { SideEffectBadge, StatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/page";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { usePublishCandidate } from "@/hooks/use-discovery";
import { DataTable, type Column } from "@/components/ui/data-table";
import { JsonViewer } from "@/components/ui/json-viewer";
import { Tooltip } from "@/components/ui/tooltip";
import { WorkflowSteps } from "@/components/workflows/workflow-steps";
import { formatNumber, formatPercent, formatUsd } from "@/lib/format";
import { cn } from "@/lib/utils";

const REVIEW_NOTE =
  "Held for human review: irreversible operations are never executed during discovery, so this candidate has no validation runs. Publishing makes it available, but every production execution still requires per-execution approval.";

function CandidateDetail({ c }: { c: DiscoveryCandidateDTO }) {
  const steps = (c.workflow as { steps?: unknown } | null)?.steps;
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="flex flex-col gap-2">
        {c.status === "awaiting_approval" ? (
          <Callout tone="warning" icon={<ShieldAlert />} title="Awaiting review">
            {REVIEW_NOTE}
          </Callout>
        ) : null}
        <p className="text-xs text-muted-foreground">{c.description}</p>
        {c.validation.issues.length > 0 ? (
          <ul className="flex flex-col gap-1 rounded-md border border-warning/30 bg-warning-muted p-2">
            {c.validation.issues.map((i, idx) => (
              <li key={idx} className="font-mono text-[11px] text-warning">
                {i}
              </li>
            ))}
          </ul>
        ) : null}
        {c.rejectionReason ? (
          <p className="rounded-md border border-danger/30 bg-danger-muted p-2 font-mono text-[11px] text-danger">{c.rejectionReason}</p>
        ) : null}
        {steps ? <WorkflowSteps steps={steps} /> : null}
      </div>
      <JsonViewer value={c.workflow} title="workflow.json" defaultDepth={2} />
    </div>
  );
}

export function CandidatesTable({ jobId, candidates }: { jobId: string; candidates: DiscoveryCandidateDTO[] | undefined }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const publish = usePublishCandidate(jobId);
  const columns: Column<DiscoveryCandidateDTO>[] = [
    {
      id: "expand",
      header: "",
      className: "w-6 pr-0",
      cell: (c) => <ChevronRight className={cn("size-3.5 text-subtle-foreground transition-transform", expanded === c.id && "rotate-90")} />,
    },
    {
      id: "key",
      header: "Candidate",
      cell: (c) => (
        <div className="max-w-64">
          <span className="block truncate font-mono text-xs text-foreground">{c.actionKey}</span>
          <span className="block truncate text-[11px] text-subtle-foreground">{c.name}</span>
        </div>
      ),
      sortValue: (c) => c.actionKey,
    },
    { id: "status", header: "Status", cell: (c) => <StatusBadge status={c.status} />, sortValue: (c) => c.status },
    { id: "side", header: "Side effect", cell: (c) => <SideEffectBadge sideEffect={c.sideEffect} />, hideBelow: "lg" },
    {
      id: "priority",
      header: "H(a)",
      align: "right",
      cell: (c) => (
        <Tooltip content="Discovery priority score H(a): expected value of discovering this action net of cost.">
          <span className="font-mono text-xs">{formatNumber(c.priorityScore, { digits: 3 })}</span>
        </Tooltip>
      ),
      sortValue: (c) => c.priorityScore,
      hideBelow: "md",
    },
    {
      id: "validation",
      header: "Validated",
      align: "right",
      cell: (c) => (
        <span className="font-mono text-xs">
          {c.validation.successes}/{c.validation.attempts}
        </span>
      ),
      sortValue: (c) => c.validation.attempts,
    },
    {
      id: "wilson",
      header: "Wilson lo",
      align: "right",
      cell: (c) => <span className="font-mono text-xs">{formatPercent(c.validation.wilsonLower)}</span>,
      sortValue: (c) => c.validation.wilsonLower,
    },
    { id: "cost", header: "Cost", align: "right", cell: (c) => <span className="font-mono text-xs">{formatUsd(c.costUsd)}</span>, hideBelow: "md" },
    {
      id: "reason",
      header: "Rejection reason",
      cell: (c) =>
        c.rejectionReason ? (
          <span className="block max-w-56 truncate text-xs text-danger" title={c.rejectionReason}>
            {c.rejectionReason}
          </span>
        ) : (
          <span className="text-subtle-foreground">—</span>
        ),
      hideBelow: "xl",
    },
    {
      id: "publish",
      header: "",
      align: "right",
      cell: (c) =>
        c.status === "awaiting_approval" ? (
          <Tooltip content={REVIEW_NOTE}>
            <Button
              size="xs"
              variant="outline"
              loading={publish.isPending && publish.variables === c.id}
              disabled={publish.isPending}
              onClick={(e) => {
                e.stopPropagation();
                publish.mutate(c.id);
              }}
            >
              {!(publish.isPending && publish.variables === c.id) ? <Upload /> : null}
              Publish after review
            </Button>
          </Tooltip>
        ) : null,
    },
  ];
  return (
    <>
    {publish.error ? <ErrorState error={publish.error} compact className="m-3" /> : null}
    {publish.data ? (
      <p className="mx-3 mt-3 rounded-md border border-success/30 bg-success-muted px-3 py-2 text-xs text-success">
        Published v{publish.data.version} ({publish.data.status})
        {publish.data.approvalId ? ` · approval ${publish.data.approvalId} required for production executions` : ""}
      </p>
    ) : null}
    <DataTable
      columns={columns}
      rows={candidates}
      rowKey={(c) => c.id}
      onRowClick={(c) => setExpanded((e) => (e === c.id ? null : c.id))}
      expandedKey={expanded}
      renderExpanded={(c) => <CandidateDetail c={c} />}
      empty={<EmptyState compact title="No candidates yet" description="Candidates appear once the identify stage completes." />}
    />
    </>
  );
}
