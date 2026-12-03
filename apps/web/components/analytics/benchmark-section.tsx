"use client";

import { FlaskConical, Play } from "lucide-react";
import { useState } from "react";
import { CategoryBarChart } from "@/components/charts/charts";
import { ProvenanceBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChartCard } from "@/components/ui/chart-card";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Section } from "@/components/ui/page";
import { Select } from "@/components/ui/select";
import { EmptyState, ErrorState, MutationFeedback } from "@/components/ui/states";
import { useBenchmarks, useRunBenchmark } from "@/hooks/use-platform";
import { latestPerStrategy, type LatestStrategyResult, STRATEGY_LABEL, successRate } from "@/lib/benchmarks";
import { formatDuration, formatNumber, formatPercent, formatRelativeTime, formatUsd, shortId } from "@/lib/format";

const COLUMNS: Column<LatestStrategyResult>[] = [
  {
    id: "strategy",
    header: "Strategy",
    cell: (r) => (
      <div>
        <span className="block text-[13px] text-foreground">{STRATEGY_LABEL[r.strategy]}</span>
        <span className="font-mono text-[10px] text-subtle-foreground">
          run {shortId(r.runId)} · {formatRelativeTime(r.runAt)}
        </span>
      </div>
    ),
  },
  {
    id: "success",
    header: "Verified successes",
    align: "right",
    cell: (r) => (
      <span className="font-mono text-xs">
        {r.verifiedSuccesses}/{r.attempts} <span className="text-subtle-foreground">({formatPercent(successRate(r), 0)})</span>
      </span>
    ),
  },
  { id: "cost", header: "Total cost", align: "right", cell: (r) => <span className="font-mono text-xs">{formatUsd(r.totalCostUsd)}</span> },
  { id: "cps", header: "Cost / success", align: "right", cell: (r) => <span className="font-mono text-xs">{formatUsd(r.costPerSuccessUsd)}</span> },
  { id: "lat", header: "Avg latency", align: "right", cell: (r) => <span className="font-mono text-xs">{formatDuration(r.avgLatencyMs)}</span>, hideBelow: "sm" },
  { id: "p95", header: "p95 latency", align: "right", cell: (r) => <span className="font-mono text-xs">{formatDuration(r.p95LatencyMs)}</span>, hideBelow: "md" },
  { id: "calls", header: "Model calls", align: "right", cell: (r) => <span className="font-mono text-xs">{formatNumber(r.modelCalls)}</span>, hideBelow: "md" },
  { id: "reuse", header: "Reuse rate", align: "right", cell: (r) => <span className="font-mono text-xs">{formatPercent(r.workflowReuseRate, 0)}</span>, hideBelow: "lg" },
  { id: "recovered", header: "Recovered", align: "right", cell: (r) => <span className="font-mono text-xs">{formatNumber(r.recoveredFailures)}</span>, hideBelow: "lg" },
  { id: "prov", header: "Provenance", cell: (r) => <ProvenanceBadge provenance={r.provenance} />, hideBelow: "xl" },
];

function RunBenchmarkControls() {
  const run = useRunBenchmark();
  const [tasks, setTasks] = useState("20");
  const [provider, setProvider] = useState<"deterministic" | "anthropic">("deterministic");
  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="flex items-center gap-2">
        <Input aria-label="Tasks" type="number" min="1" className="h-7 w-20 font-mono text-xs" value={tasks} onChange={(e) => setTasks(e.target.value)} />
        <Select
          size="sm"
          aria-label="Provider"
          className="w-36"
          value={provider}
          onValueChange={(v) => setProvider(v === "anthropic" ? "anthropic" : "deterministic")}
          options={[
            { value: "deterministic", label: "deterministic" },
            { value: "anthropic", label: "anthropic (live)" },
          ]}
        />
        <Button size="sm" variant="primary" loading={run.isPending} onClick={() => run.mutate({ tasks: Number(tasks) || undefined, provider })}>
          {!run.isPending ? <Play /> : null}
          Run benchmark
        </Button>
      </div>
      <MutationFeedback error={run.error} success={run.data ? `Queued benchmark job ${shortId(run.data.jobId)} — results appear when the worker finishes.` : undefined} />
    </div>
  );
}

/** Raw AI vs cached workflow vs direct API comparison. */
export function BenchmarkSection() {
  const q = useBenchmarks();
  const latest = latestPerStrategy(q.data?.items ?? []);
  const chartRows = latest.map((r) => ({
    strategy: STRATEGY_LABEL[r.strategy],
    costPerSuccess: r.costPerSuccessUsd,
    avgLatency: r.avgLatencyMs,
    p95Latency: r.p95LatencyMs,
    successRate: successRate(r),
    modelCalls: r.modelCalls,
  }));
  const empty = latest.length === 0;

  return (
    <Section
      title="Benchmarks"
      description="Same task set executed three ways. Latest result per strategy."
      actions={<RunBenchmarkControls />}
    >
      {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}
      <Card className="overflow-hidden">
        <DataTable
          columns={COLUMNS}
          rows={q.data ? latest : undefined}
          loading={q.isLoading}
          rowKey={(r) => r.strategy}
          empty={<EmptyState icon={FlaskConical} title="No benchmark runs yet" description="Run a benchmark to compare strategies on cost, latency and reliability." />}
        />
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        <ChartCard title="Cost per verified success" loading={q.isLoading} empty={empty} emptyDescription="Run a benchmark to populate.">
          <CategoryBarChart
            data={chartRows}
            xKey="strategy"
            series={[{ key: "costPerSuccess", label: "Cost / success", color: "var(--chart-1)" }]}
            valueFormatter={(v) => formatUsd(v)}
          />
        </ChartCard>
        <ChartCard title="Latency" description="Average vs p95" loading={q.isLoading} empty={empty} emptyDescription="Run a benchmark to populate.">
          <CategoryBarChart
            data={chartRows}
            xKey="strategy"
            series={[
              { key: "avgLatency", label: "Avg", color: "var(--chart-6)" },
              { key: "p95Latency", label: "p95", color: "var(--chart-4)" },
            ]}
            valueFormatter={(v) => formatDuration(v)}
          />
        </ChartCard>
        <ChartCard title="Verified success rate" loading={q.isLoading} empty={empty} emptyDescription="Run a benchmark to populate.">
          <CategoryBarChart
            data={chartRows}
            xKey="strategy"
            series={[{ key: "successRate", label: "Success rate", color: "var(--chart-2)" }]}
            valueFormatter={(v) => formatPercent(v, 0)}
          />
        </ChartCard>
      </div>
    </Section>
  );
}
