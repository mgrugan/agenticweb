"use client";

import { DiscoveryThroughputChart } from "@/components/charts/analytics-charts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyValueList } from "@/components/ui/misc";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { ErrorState } from "@/components/ui/states";
import { KpiGrid, KpiTile, ProgressBar } from "@/components/ui/stats";
import { useComputeStatus } from "@/hooks/use-platform";
import { formatPercent, formatRelativeTime, formatTokens, formatUsd } from "@/lib/format";
import { QueueStats } from "./queue-stats";
import { WorkersTable } from "./workers-table";

export function ComputeView() {
  const q = useComputeStatus();
  const c = q.data;
  const loading = q.isLoading;
  const budgetRatio = c && c.budgets.globalDailyUsd > 0 ? c.budgets.spentTodayUsd / c.budgets.globalDailyUsd : 0;

  return (
    <PageContainer>
      <PageHeader
        title="Compute Infrastructure"
        description="Discovery and benchmark workers, BullMQ queues, inference budgets and token consumption."
        meta={
          c ? (
            <>
              <Badge tone={c.redisConnected ? "success" : "danger"} dot>
                redis {c.redisConnected ? "connected" : "disconnected"}
              </Badge>
              <span className="text-[11px] text-subtle-foreground">updated {formatRelativeTime(c.generatedAt)} · polling every 3s</span>
            </>
          ) : null
        }
      />
      {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}

      <KpiGrid className="lg:grid-cols-6">
        <KpiTile loading={loading} label="Active workers" value={c?.activeWorkers ?? "—"} sub={c ? `${c.workers.length} registered` : undefined} />
        <KpiTile loading={loading} label="Available slots" value={c?.availableSlots ?? "—"} />
        <KpiTile loading={loading} label="Inference spend" value={formatUsd(c?.inferenceSpendUsd)} sub="all time" />
        <KpiTile loading={loading} label="Tokens in / out" value={c ? `${formatTokens(c.tokens.in)} / ${formatTokens(c.tokens.out)}` : "—"} sub="all time" />
        <KpiTile
          loading={loading}
          label="Tokens 24h"
          value={c ? `${formatTokens(c.tokens.last24hIn)} / ${formatTokens(c.tokens.last24hOut)}` : "—"}
          sub="in / out"
        />
        <KpiTile loading={loading} label="Per-job default budget" value={formatUsd(c?.budgets.perJobDefaultUsd)} />
      </KpiGrid>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Daily budget</CardTitle>
            <span className="font-mono text-xs text-muted-foreground">{formatPercent(budgetRatio, 0)}</span>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="font-mono text-xl tabular-nums">
              {formatUsd(c?.budgets.spentTodayUsd)}
              <span className="text-sm text-subtle-foreground"> / {formatUsd(c?.budgets.globalDailyUsd)}</span>
            </div>
            <ProgressBar
              value={budgetRatio}
              tone={budgetRatio >= 1 ? "danger" : budgetRatio > 0.8 ? "warning" : "primary"}
              label="Daily budget used"
            />
            <KeyValueList
              items={[
                { label: "Global daily cap", value: formatUsd(c?.budgets.globalDailyUsd), mono: true },
                { label: "Spent today", value: formatUsd(c?.budgets.spentTodayUsd), mono: true },
                {
                  label: "Remaining",
                  value: c ? formatUsd(Math.max(0, c.budgets.globalDailyUsd - c.budgets.spentTodayUsd)) : "—",
                  mono: true,
                },
              ]}
            />
            <p className="text-[11px] text-subtle-foreground">Jobs are stopped with status budget_exceeded when a cap is reached.</p>
          </CardContent>
        </Card>
        <DiscoveryThroughputChart
          className="lg:col-span-2"
          data={c?.throughput}
          loading={loading}
          title="Worker throughput"
          description="Jobs processed per bucket"
        />
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Workers</CardTitle>
        </CardHeader>
        <WorkersTable workers={c?.workers} loading={loading} />
      </Card>
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Queues</CardTitle>
        </CardHeader>
        <QueueStats queues={c?.queues} redisConnected={c?.redisConnected} />
      </Card>
    </PageContainer>
  );
}
