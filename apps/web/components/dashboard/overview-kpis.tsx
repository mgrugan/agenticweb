import type { AnalyticsDTO } from "@iae/shared-types";
import { AlertOctagon, CheckCircle2, Coins, Cpu, Globe2, Layers, ListOrdered, PiggyBank, Play } from "lucide-react";
import { KpiGrid, KpiTile } from "@/components/ui/stats";
import { formatNumber, formatPercent, formatUsd } from "@/lib/format";

export function OverviewKpis({ totals, loading }: { totals: AnalyticsDTO["totals"] | undefined; loading?: boolean }) {
  const t = totals;
  return (
    <KpiGrid className="lg:grid-cols-3 xl:grid-cols-5">
      <KpiTile
        loading={loading}
        icon={CheckCircle2}
        label="Verified actions"
        value={formatNumber(t?.verifiedActions)}
        sub="active in registry"
      />
      <KpiTile loading={loading} icon={Globe2} label="Indexed services" value={formatNumber(t?.indexedServices)} />
      <KpiTile loading={loading} icon={Play} label="Total executions" value={formatNumber(t?.totalExecutions, { compact: true })} />
      <KpiTile
        loading={loading}
        icon={Layers}
        label="Verified success rate"
        hint="Share of executions with verified success evidence. The Wilson lower bound is a conservative 95% estimate."
        value={formatPercent(t?.verifiedSuccessRate)}
        sub={`Wilson lower ${formatPercent(t?.verifiedSuccessWilsonLower)}`}
        tone={t?.verifiedSuccessRate === null || t?.verifiedSuccessRate === undefined ? "default" : t.verifiedSuccessRate >= 0.9 ? "success" : "warning"}
      />
      <KpiTile
        loading={loading}
        icon={Coins}
        label="Avg execution cost"
        value={formatUsd(t?.avgExecutionCostUsd)}
        sub={`per success ${formatUsd(t?.costPerSuccessfulExecutionUsd)}`}
      />
      <KpiTile
        loading={loading}
        icon={PiggyBank}
        label="Est. compute savings"
        hint="Raw-agent cost minus compiled execution, discovery and maintenance cost across executions."
        value={formatUsd(t?.estimatedComputeSavingsUsd)}
        tone={(t?.estimatedComputeSavingsUsd ?? 0) > 0 ? "success" : "default"}
      />
      <KpiTile loading={loading} icon={Cpu} label="Active discovery workers" value={formatNumber(t?.activeWorkers)} />
      <KpiTile loading={loading} icon={ListOrdered} label="Queued discovery jobs" value={formatNumber(t?.queuedDiscoveryJobs)} />
      <KpiTile
        loading={loading}
        icon={AlertOctagon}
        label="Failed workflows"
        value={formatNumber(t?.failedWorkflows)}
        tone={(t?.failedWorkflows ?? 0) > 0 ? "danger" : "default"}
      />
      <KpiTile
        loading={loading}
        icon={Coins}
        label="Discovery spend"
        value={formatUsd(t?.discoverySpendUsd)}
        sub={`per verified capability ${formatUsd(t?.costPerVerifiedCapabilityUsd)}`}
      />
    </KpiGrid>
  );
}
