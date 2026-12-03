"use client";

import type { IntegrationDTO } from "@iae/shared-types";
import { Blocks, CheckCircle2, CircleDashed } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/badges";
import { Card } from "@/components/ui/card";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { Skeleton } from "@/components/ui/misc";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { useIntegrations } from "@/hooks/use-platform";

export function IntegrationCard({ integration: i }: { integration: IntegrationDTO }) {
  const implemented = i.status === "implemented";
  return (
    <Card className="flex flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[13px] font-medium text-foreground">{i.name}</h3>
          <span className="font-mono text-[11px] text-subtle-foreground">{i.protocol}</span>
        </div>
        <StatusBadge status={i.status} />
      </div>
      <p className="flex-1 text-xs leading-5 text-muted-foreground">{i.description}</p>
      <div className="flex items-center gap-2 border-t border-border pt-3 text-[11px]">
        {implemented ? <CheckCircle2 className="size-3.5 text-success" /> : <CircleDashed className="size-3.5 text-subtle-foreground" />}
        <span className="text-muted-foreground">
          {implemented ? "Working implementation in this build" : "Typed extension interface only — no working adapter yet"}
        </span>
        <Badge tone={i.configured ? "success" : "outline"} className="ml-auto">
          {i.configured ? "configured" : "not configured"}
        </Badge>
      </div>
    </Card>
  );
}

function IntegrationGroup({ title, items }: { title: string; items: IntegrationDTO[] }) {
  if (items.length === 0) return null;
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-medium">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((i) => (
          <IntegrationCard key={i.id} integration={i} />
        ))}
      </div>
    </section>
  );
}

export function IntegrationsView() {
  const q = useIntegrations();
  const items = q.data?.items ?? [];
  const implemented = items.filter((i) => i.status === "implemented");
  const interfaces = items.filter((i) => i.status !== "implemented");
  return (
    <PageContainer>
      <PageHeader
        title="Integrations"
        description="Protocols the engine can discover from and serve actions through. Status labels are honest: only 'implemented' integrations work end-to-end."
        meta={
          q.data ? (
            <>
              <Badge tone="success">{implemented.length} implemented</Badge>
              <Badge tone="outline">{interfaces.length} extension interfaces</Badge>
            </>
          ) : null
        }
      />
      {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}
      {q.isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-36" />
          ))}
        </div>
      ) : null}
      {q.data && items.length === 0 ? <EmptyState icon={Blocks} title="No integrations reported by the API" /> : null}
      <IntegrationGroup title="Implemented" items={implemented} />
      <IntegrationGroup title="Extension interfaces" items={interfaces} />
    </PageContainer>
  );
}
