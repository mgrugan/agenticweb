"use client";

import { Info, Radar, SearchX } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { useExplorer } from "@/hooks/use-explorer";
import { ActionFilters } from "./action-filters";
import { ActionsTable } from "./actions-table";

export function ExplorerView() {
  const ex = useExplorer();
  const data = ex.results.data;

  return (
    <PageContainer>
      <PageHeader
        title="Action Explorer"
        description="Every verified, executable action in the registry — with live reliability and cost statistics."
        actions={
          <Button variant="secondary" size="sm" asChild>
            <Link href="/playground">Try in playground</Link>
          </Button>
        }
      />
      <ActionFilters
        query={ex.draft}
        onQueryChange={ex.setDraft}
        filters={ex.filters}
        onFilterChange={ex.setFilter}
        onClear={ex.clear}
        facets={ex.facets.data}
      />
      <p className="-mt-2 flex items-center gap-1.5 text-[11px] text-subtle-foreground">
        <Info className="size-3" />
        Search is keyword-based (name, key, description, category). Semantic search via pgvector embeddings is planned.
      </p>
      {ex.results.error ? <ErrorState error={ex.results.error} onRetry={() => void ex.results.refetch()} /> : null}
      <Card className="overflow-hidden">
        <ActionsTable
          rows={data?.items}
          loading={ex.results.isLoading}
          empty={
            ex.draft || ex.filters.service || ex.filters.category || ex.filters.status ? (
              <EmptyState icon={SearchX} title="No matching actions" description="Try a broader query or clear filters." />
            ) : (
              <EmptyState
                icon={Radar}
                title="No actions indexed yet"
                description="Run a discovery job against an authorized service to populate the registry."
                action={
                  <Button size="sm" variant="primary" asChild>
                    <Link href="/discovery">Start discovery</Link>
                  </Button>
                }
              />
            )
          }
        />
        {data && data.total > 0 ? (
          <div className="border-t border-border">
            <Pagination total={data.total} limit={ex.limit} offset={ex.offset} onOffsetChange={ex.setOffset} />
          </div>
        ) : null}
      </Card>
    </PageContainer>
  );
}
