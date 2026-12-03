"use client";

import { Radar, RefreshCw } from "lucide-react";
import Link from "next/link";
import {
  CostPerSuccessChart,
  DiscoverySpendChart,
  DiscoveryThroughputChart,
  ExecutionVolumeChart,
  SuccessRateChart,
  VerifiedCapabilitiesChart,
} from "@/components/charts/analytics-charts";
import { Button } from "@/components/ui/button";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { ErrorState } from "@/components/ui/states";
import { useAnalytics } from "@/hooks/use-platform";
import { OverviewKpis } from "./overview-kpis";
import { ProvenanceNote } from "./provenance-note";
import { RecentActivity } from "./recent-activity";

export function OverviewView() {
  const analytics = useAnalytics();
  const a = analytics.data;
  const loading = analytics.isLoading;
  const s = a?.series;

  return (
    <PageContainer>
      <PageHeader
        title="Overview"
        description="Verified internet actions, execution reliability and the compute spent discovering them."
        actions={
          <>
            <Button variant="ghost" size="sm" onClick={() => void analytics.refetch()} loading={analytics.isFetching}>
              {!analytics.isFetching ? <RefreshCw /> : null}
              Refresh
            </Button>
            <Button variant="primary" size="sm" asChild>
              <Link href="/discovery">
                <Radar />
                New discovery job
              </Link>
            </Button>
          </>
        }
      />
      {analytics.error ? <ErrorState error={analytics.error} onRetry={() => void analytics.refetch()} /> : null}
      {a ? <ProvenanceNote note={a.provenanceNote} breakdown={a.provenanceBreakdown} generatedAt={a.generatedAt} /> : null}
      <OverviewKpis totals={a?.totals} loading={loading} />
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <VerifiedCapabilitiesChart data={s?.verifiedCapabilities} loading={loading} />
        <ExecutionVolumeChart data={s?.executionVolume} loading={loading} />
        <SuccessRateChart data={s?.successRate} loading={loading} />
        <CostPerSuccessChart data={s?.costPerSuccess} loading={loading} />
        <DiscoverySpendChart data={s?.discoverySpend} loading={loading} />
        <DiscoveryThroughputChart data={s?.discoveryThroughput} loading={loading} />
      </div>
      <RecentActivity />
    </PageContainer>
  );
}
