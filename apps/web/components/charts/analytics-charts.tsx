"use client";

import type { TimeseriesPoint } from "@iae/shared-types";
import { ChartCard } from "@/components/ui/chart-card";
import { formatNumber, formatPercent, formatUsd } from "@/lib/format";
import { findBandKeys, hasData, inferSeries } from "@/lib/series";
import { BandChart, StackedBarChart, TimeseriesChart } from "./charts";

/**
 * Pre-wired chart cards for AnalyticsDTO / ComputeStatusDTO series. Each card handles
 * loading and empty states and infers series keys from the data, so the backend can add
 * series without breaking the UI.
 */

interface SeriesCardProps {
  data: TimeseriesPoint[] | undefined;
  loading?: boolean;
  className?: string;
}

const EMPTY_HINT = "No data yet — run a discovery job.";

export function VerifiedCapabilitiesChart({ data, loading, className }: SeriesCardProps) {
  return (
    <ChartCard
      title="Verified capabilities"
      description="Actions with verified workflows over time"
      loading={loading}
      empty={!hasData(data)}
      emptyDescription={EMPTY_HINT}
      className={className}
    >
      <TimeseriesChart data={data ?? []} series={inferSeries(data)} valueFormatter={(v) => formatNumber(v, { digits: 0 })} />
    </ChartCard>
  );
}

export function ExecutionVolumeChart({ data, loading, className }: SeriesCardProps) {
  const series = inferSeries(data);
  const order = (k: string) => (/success|verified/i.test(k) ? 0 : /fail/i.test(k) ? 1 : /unknown/i.test(k) ? 2 : 3);
  series.sort((a, b) => order(a.key) - order(b.key));
  return (
    <ChartCard
      title="Execution volume"
      description="Verified success · failed · unknown"
      loading={loading}
      empty={!hasData(data)}
      emptyDescription="No executions yet — execute an action from the Explorer or Playground."
      className={className}
    >
      <StackedBarChart data={data ?? []} series={series} valueFormatter={(v) => formatNumber(v, { digits: 0 })} />
    </ChartCard>
  );
}

export function CostPerSuccessChart({ data, loading, className }: SeriesCardProps) {
  return (
    <ChartCard
      title="Cost per successful execution"
      description="USD, including model calls and retries"
      loading={loading}
      empty={!hasData(data)}
      emptyDescription={EMPTY_HINT}
      className={className}
    >
      <TimeseriesChart data={data ?? []} series={inferSeries(data)} valueFormatter={(v) => formatUsd(v)} variant="line" />
    </ChartCard>
  );
}

export function DiscoverySpendChart({ data, loading, className }: SeriesCardProps) {
  return (
    <ChartCard
      title="Discovery compute spend"
      description="USD spent on discovery (inference + validation)"
      loading={loading}
      empty={!hasData(data)}
      emptyDescription={EMPTY_HINT}
      className={className}
    >
      <TimeseriesChart data={data ?? []} series={inferSeries(data)} valueFormatter={(v) => formatUsd(v)} />
    </ChartCard>
  );
}

export function SuccessRateChart({ data, loading, className }: SeriesCardProps) {
  const keys = findBandKeys(data);
  return (
    <ChartCard
      title="Execution success rate"
      description="Verified success share with Wilson 95% interval"
      loading={loading}
      empty={!hasData(data) || !keys.value}
      emptyDescription={EMPTY_HINT}
      className={className}
    >
      {keys.value ? (
        <BandChart
          data={data ?? []}
          valueKey={keys.value}
          lowerKey={keys.lower}
          upperKey={keys.upper}
          valueFormatter={(v) => formatPercent(v, 0)}
        />
      ) : null}
    </ChartCard>
  );
}

export function DiscoveryThroughputChart({
  data,
  loading,
  className,
  title = "Discovery throughput",
  description = "Candidates processed / actions published per bucket",
}: SeriesCardProps & { title?: string; description?: string }) {
  return (
    <ChartCard
      title={title}
      description={description}
      loading={loading}
      empty={!hasData(data)}
      emptyDescription={EMPTY_HINT}
      className={className}
    >
      <StackedBarChart
        data={data ?? []}
        series={inferSeries(data).filter((s) => !/spend|cost|usd|token/i.test(s.key))}
        valueFormatter={(v) => formatNumber(v, { digits: 0 })}
      />
    </ChartCard>
  );
}
