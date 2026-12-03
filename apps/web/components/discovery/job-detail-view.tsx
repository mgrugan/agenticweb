"use client";

import { DiscoveryStage, type DiscoveryJobDTO } from "@iae/shared-types";
import { ArrowLeft, Ban } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ProvenanceBadge, StatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonViewer } from "@/components/ui/json-viewer";
import { KeyValueList } from "@/components/ui/misc";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { ErrorState, LoadingBlock } from "@/components/ui/states";
import { KpiGrid, KpiTile, ProgressBar, Stepper } from "@/components/ui/stats";
import { useCancelDiscoveryJob, useDiscoveryJob } from "@/hooks/use-discovery";
import { formatDateTime, formatDuration, formatPercent, formatTokens, formatUsd } from "@/lib/format";
import { isJobActive } from "@/lib/status";
import { CandidatesTable } from "./candidates-table";
import { JobLog } from "./job-log";

const STAGES = DiscoveryStage.options.map((s) => ({ id: s, label: s }));

function elapsed(job: DiscoveryJobDTO): number | null {
  if (!job.startedAt) return null;
  const end = job.finishedAt ? new Date(job.finishedAt).getTime() : Date.now();
  return end - new Date(job.startedAt).getTime();
}

function BudgetBar({ job }: { job: DiscoveryJobDTO }) {
  const ratio = job.budgetUsd > 0 ? job.costUsd / job.budgetUsd : 0;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between text-xs">
        <span className="text-muted-foreground">Cost vs budget</span>
        <span className="font-mono tabular-nums">
          {formatUsd(job.costUsd)} <span className="text-subtle-foreground">/ {formatUsd(job.budgetUsd)}</span>
        </span>
      </div>
      <ProgressBar value={ratio} tone={ratio >= 1 ? "danger" : ratio > 0.8 ? "warning" : "primary"} label="Budget used" />
      <span className="text-[11px] text-subtle-foreground">{formatPercent(ratio, 0)} of budget used</span>
    </div>
  );
}

export function DiscoveryJobDetailView({ id }: { id: string }) {
  const q = useDiscoveryJob(id);
  const cancel = useCancelDiscoveryJob();
  const job = q.data;
  const live = isJobActive(job?.status);
  const progressMax = job && job.progress > 1 ? 100 : 1;

  return (
    <PageContainer>
      <div>
        <Button variant="ghost" size="xs" asChild className="-ml-2">
          <Link href="/discovery">
            <ArrowLeft />
            Discovery Engine
          </Link>
        </Button>
      </div>
      {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}
      {!job && q.isLoading ? <LoadingBlock rows={6} /> : null}
      {job ? (
        <>
          <PageHeader
            title={
              <span className="flex items-center gap-2">
                Discovery · <span className="font-mono">{job.serviceSlug}</span>
              </span>
            }
            description={<span className="font-mono text-xs">{job.id}</span>}
            meta={
              <>
                <StatusBadge status={job.status} />
                <ProvenanceBadge provenance={job.provenance} />
                <Badge tone="outline" mono>
                  {job.provider}
                  {job.model ? ` · ${job.model}` : ""}
                </Badge>
                <Badge tone="outline" mono>
                  {job.config.mode}
                </Badge>
                {live ? <span className="text-[11px] text-subtle-foreground">live · polling every 1s</span> : null}
              </>
            }
            actions={
              live ? (
                <Button variant="danger-outline" size="sm" loading={cancel.isPending} onClick={() => cancel.mutate(job.id)}>
                  {!cancel.isPending ? <Ban /> : null}
                  Cancel job
                </Button>
              ) : null
            }
          />
          {cancel.error ? <ErrorState error={cancel.error} compact /> : null}
          {job.error ? <ErrorState error={new Error(job.error)} compact /> : null}

          <Card>
            <CardContent className="flex flex-col gap-4">
              <Stepper steps={STAGES} current={job.stage} failed={job.status === "failed" || job.status === "budget_exceeded"} />
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-mono tabular-nums">{formatPercent(job.progress / progressMax, 0)}</span>
                  </div>
                  <ProgressBar value={job.progress} max={progressMax} tone={job.status === "completed" ? "success" : "primary"} />
                  <span className="text-[11px] text-subtle-foreground">
                    stage <span className="font-mono">{job.stage}</span> · elapsed {formatDuration(elapsed(job))}
                  </span>
                </div>
                <BudgetBar job={job} />
              </div>
            </CardContent>
          </Card>

          <KpiGrid className="lg:grid-cols-6">
            <KpiTile label="Candidates found" value={job.candidatesFound} />
            <KpiTile label="Verified" value={job.candidatesVerified} tone={job.candidatesVerified > 0 ? "success" : "default"} />
            <KpiTile label="Rejected" value={job.candidatesRejected} tone={job.candidatesRejected > 0 ? "warning" : "default"} />
            <KpiTile label="Published" value={job.actionsPublished} />
            <KpiTile label="Tokens in / out" value={`${formatTokens(job.tokensIn)} / ${formatTokens(job.tokensOut)}`} />
            <KpiTile label="Model calls" value={job.modelCalls} sub={job.provider === "deterministic" ? "deterministic, $0 inference" : undefined} />
          </KpiGrid>

          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Candidate workflows</CardTitle>
              <span className="text-xs text-muted-foreground">Click a row to inspect its workflow</span>
            </CardHeader>
            <CandidatesTable jobId={job.id} candidates={job.candidates} />
          </Card>

          <div className="grid gap-4 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <JobLog log={job.log} live={live} />
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Configuration</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <KeyValueList
                  items={[
                    { label: "Depth", value: job.config.depth, mono: true },
                    { label: "Parallel workers", value: job.config.parallelWorkers, mono: true },
                    { label: "Max candidates", value: job.config.maxCandidates, mono: true },
                    { label: "Min samples", value: job.config.minValidation.minSamples, mono: true },
                    { label: "Min Wilson lower", value: job.config.minValidation.minWilsonLowerBound, mono: true },
                    { label: "Reason", value: job.config.reason, mono: true },
                    { label: "Worker", value: job.workerId ?? "—", mono: true },
                    { label: "Created", value: formatDateTime(job.createdAt) },
                    { label: "Finished", value: formatDateTime(job.finishedAt) },
                  ]}
                />
                <JsonViewer value={job.config} title="config" defaultDepth={1} maxHeightClass="max-h-56" />
              </CardContent>
            </Card>
          </div>
        </>
      ) : null}
    </PageContainer>
  );
}
