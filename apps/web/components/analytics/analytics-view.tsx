"use client";

import { CostPerSuccessChart, DiscoverySpendChart, ExecutionVolumeChart, SuccessRateChart } from "@/components/charts/analytics-charts";
import { ProvenanceNote } from "@/components/dashboard/provenance-note";
import { Card } from "@/components/ui/card";
import { PageContainer, PageHeader, Section } from "@/components/ui/page";
import { ErrorState } from "@/components/ui/states";
import { KpiGrid, KpiTile } from "@/components/ui/stats";
import { useAnalytics } from "@/hooks/use-platform";
import { formatPercent, formatUsd } from "@/lib/format";
import { AmortizationTable } from "./amortization-table";
import { BenchmarkSection } from "./benchmark-section";
import { PriorityTable } from "./priority-table";
import { ScalingChart } from "./scaling-chart";

export function AnalyticsView() {
  const q = useAnalytics();
  const a = q.data;
  const loading = q.isLoading;
  return (
    <PageContainer>
      <PageHeader
        title="Analytics"
        description="Reliability, unit economics, discovery prioritization and scaling of the capability registry."
      />
      {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}
      {a ? <ProvenanceNote note={a.provenanceNote} breakdown={a.provenanceBreakdown} generatedAt={a.generatedAt} /> : null}

      <KpiGrid className="lg:grid-cols-4">
        <KpiTile loading={loading} label="Verified success rate" value={formatPercent(a?.totals.verifiedSuccessRate)} sub={`Wilson lower ${formatPercent(a?.totals.verifiedSuccessWilsonLower)}`} />
        <KpiTile loading={loading} label="Cost per successful execution" value={formatUsd(a?.totals.costPerSuccessfulExecutionUsd)} />
        <KpiTile loading={loading} label="Cost per verified capability" value={formatUsd(a?.totals.costPerVerifiedCapabilityUsd)} />
        <KpiTile loading={loading} label="Estimated savings" value={formatUsd(a?.totals.estimatedComputeSavingsUsd)} />
      </KpiGrid>

      <div className="grid gap-4 lg:grid-cols-2">
        <SuccessRateChart data={a?.series.successRate} loading={loading} />
        <ExecutionVolumeChart data={a?.series.executionVolume} loading={loading} />
        <CostPerSuccessChart data={a?.series.costPerSuccess} loading={loading} />
        <DiscoverySpendChart data={a?.series.discoverySpend} loading={loading} />
      </div>

      <Section title="Amortization" description="Raw-agent cost vs compiled execution, including discovery and maintenance. Break-even is the execution count after which compiling pays off.">
        <Card className="overflow-hidden">
          <AmortizationTable rows={a?.amortization} loading={loading} />
        </Card>
      </Section>

      <div className="grid gap-4 xl:grid-cols-2">
        <Section title="Discovery priority H(a)" description="H(a) = demand × ΔP(success) × value − discovery cost − maintenance cost. Highest first.">
          <Card className="overflow-hidden">
            <PriorityTable rows={a?.priorities} loading={loading} />
          </Card>
        </Section>
        <Section title="Scaling" description="Does capability coverage grow predictably with discovery spend?">
          <ScalingChart scaling={a?.scaling} loading={loading} />
        </Section>
      </div>

      <BenchmarkSection />
    </PageContainer>
  );
}
