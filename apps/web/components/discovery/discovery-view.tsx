"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { ErrorState } from "@/components/ui/states";
import { useDiscoveryJobs } from "@/hooks/use-discovery";
import { isJobActive } from "@/lib/status";
import { DiscoveryJobForm } from "./job-form";
import { DiscoveryJobsTable } from "./jobs-table";

export function DiscoveryView() {
  const jobs = useDiscoveryJobs();
  const active = jobs.data?.items.filter((j) => isJobActive(j.status)).length ?? 0;
  return (
    <PageContainer>
      <PageHeader
        title="Discovery Engine"
        description="Authorize → inspect → identify → describe → generate → test → verify → publish. Candidates only publish when their Wilson lower bound clears the threshold."
      />
      <div className="grid gap-4 xl:grid-cols-[420px_1fr]">
        <DiscoveryJobForm />
        <Card className="min-w-0 overflow-hidden">
          <CardHeader>
            <CardTitle>Jobs</CardTitle>
            <span className="text-xs text-muted-foreground">
              {active > 0 ? `${active} running · polling every 2s` : `${jobs.data?.items.length ?? 0} total`}
            </span>
          </CardHeader>
          {jobs.error ? <ErrorState error={jobs.error} onRetry={() => void jobs.refetch()} className="m-3" /> : null}
          <DiscoveryJobsTable jobs={jobs.data?.items} loading={jobs.isLoading} />
        </Card>
      </div>
    </PageContainer>
  );
}
