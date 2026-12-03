"use client";

import type { AnalyticsDTO } from "@iae/shared-types";
import { NumericLineChart } from "@/components/charts/charts";
import { Badge } from "@/components/ui/badge";
import { ChartCard } from "@/components/ui/chart-card";
import { formatNumber, formatUsd } from "@/lib/format";

function FitStatus({ fit, points }: { fit: AnalyticsDTO["scaling"]["fit"]; points: number }) {
  if (fit.status === "insufficient_data") {
    return (
      <span>
        <Badge tone="warning">no fit</Badge>{" "}
        No scaling law is fitted yet — {points} of at least {fit.minPoints} data points. The curve below is raw observations only.
      </span>
    );
  }
  return (
    <span className="font-mono">
      <Badge tone="success">fitted</Badge> capabilities ≈ {formatNumber(fit.coefficient, { digits: 3 })} · spend
      <sup>{formatNumber(fit.exponent, { digits: 3 })}</sup> · R² = {formatNumber(fit.r2, { digits: 3 })}
    </span>
  );
}

/** Cumulative discovery spend vs verified / useful capabilities, with the power-law fit status. */
export function ScalingChart({ scaling, loading }: { scaling: AnalyticsDTO["scaling"] | undefined; loading?: boolean }) {
  const rows = (scaling?.points ?? []).map((p) => ({ ...p }));
  return (
    <ChartCard
      title="Scaling: spend vs capabilities"
      description="Cumulative discovery spend (x) against verified and useful capabilities (y)"
      loading={loading}
      empty={rows.length === 0}
      emptyDescription="No data yet — run a discovery job."
      heightClass="h-64"
      footer={scaling ? <FitStatus fit={scaling.fit} points={rows.length} /> : undefined}
    >
      <NumericLineChart
        data={rows}
        xKey="cumulativeSpendUsd"
        series={[
          { key: "verifiedCapabilities", label: "Verified", color: "var(--chart-1)" },
          { key: "usefulCapabilities", label: "Useful", color: "var(--chart-2)" },
        ]}
        xFormatter={(v) => formatUsd(v)}
        valueFormatter={(v) => formatNumber(v, { digits: 0 })}
      />
    </ChartCard>
  );
}
