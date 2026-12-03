"use client";

import type { ActionDetailDTO } from "@iae/shared-types";
import { StackedBarChart, TimeseriesChart } from "@/components/charts/charts";
import { ChartCard } from "@/components/ui/chart-card";
import { formatDuration, formatNumber, formatUsd } from "@/lib/format";

/** Daily performance history for one action. */
export function ActionPerformance({ performance }: { performance: ActionDetailDTO["performance"] }) {
  const rows = performance.map((p) => ({
    bucket: p.day,
    successes: p.successes,
    other: Math.max(0, p.executions - p.successes),
    avgLatencyMs: p.avgLatencyMs,
    avgCostUsd: p.avgCostUsd,
  }));
  const empty = rows.length === 0;
  const emptyDescription = "No executions recorded for this action yet. Use the Test tab to run it.";
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <ChartCard title="Executions / day" description="Verified successes vs other outcomes" empty={empty} emptyDescription={emptyDescription}>
        <StackedBarChart
          data={rows}
          series={[
            { key: "successes", label: "Verified success", color: "var(--chart-2)" },
            { key: "other", label: "Failed / unknown", color: "var(--chart-3)" },
          ]}
          valueFormatter={(v) => formatNumber(v, { digits: 0 })}
        />
      </ChartCard>
      <ChartCard title="Average latency" empty={empty} emptyDescription={emptyDescription}>
        <TimeseriesChart
          data={rows}
          series={[{ key: "avgLatencyMs", label: "Avg latency", color: "var(--chart-1)" }]}
          valueFormatter={(v) => formatDuration(v)}
          variant="line"
        />
      </ChartCard>
      <ChartCard title="Average cost" empty={empty} emptyDescription={emptyDescription}>
        <TimeseriesChart
          data={rows}
          series={[{ key: "avgCostUsd", label: "Avg cost", color: "var(--chart-6)" }]}
          valueFormatter={(v) => formatUsd(v)}
          variant="line"
        />
      </ChartCard>
    </div>
  );
}
