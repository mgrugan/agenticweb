"use client";

import { ExecutionStatus } from "@iae/shared-types";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { Pagination } from "@/components/ui/pagination";
import { Select } from "@/components/ui/select";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { useActions } from "@/hooks/use-actions";
import { useExecutionsPage } from "@/hooks/use-executions-page";
import { statusLabel } from "@/lib/status";
import { ExecutionDrawer } from "./execution-drawer";
import { ExecutionsTable } from "./executions-table";

export function ExecutionsView() {
  const p = useExecutionsPage();
  const actions = useActions({ limit: 200 });
  const data = p.list.data;

  return (
    <PageContainer>
      <PageHeader
        title="Executions"
        description="Every action execution with its verified outcome. Outcomes without evidence are UNKNOWN — never silently reported as success."
      />
      <div className="flex flex-col gap-2 sm:flex-row">
        <Select
          aria-label="Status"
          className="sm:w-48"
          value={p.status}
          onValueChange={p.setStatus}
          options={[{ value: "", label: "All statuses" }, ...ExecutionStatus.options.map((s) => ({ value: s, label: statusLabel(s) }))]}
        />
        <Select
          aria-label="Action"
          className="sm:w-72"
          value={p.actionId}
          onValueChange={p.setActionId}
          options={[{ value: "", label: "All actions" }, ...(actions.data?.items ?? []).map((a) => ({ value: a.id, label: a.key }))]}
        />
        <Select
          aria-label="Source"
          className="sm:w-40"
          value={p.source}
          onValueChange={p.setSource}
          options={[
            { value: "", label: "All sources" },
            { value: "api", label: "api" },
            { value: "discovery", label: "discovery" },
            { value: "benchmark", label: "benchmark" },
            { value: "worker", label: "worker" },
          ]}
        />
      </div>
      {p.list.error ? <ErrorState error={p.list.error} onRetry={() => void p.list.refetch()} /> : null}
      <Card className="overflow-hidden">
        <ExecutionsTable
          rows={data?.items}
          loading={p.list.isLoading}
          onSelect={(e) => p.select(e.id)}
          selectedId={p.selectedId}
          empty={
            <EmptyState
              icon={Play}
              title={p.status || p.actionId || p.source ? "No executions match these filters" : "No executions yet"}
              description="Execute an action from the Action Explorer or the API Playground."
            />
          }
        />
        {data && data.total > 0 ? (
          <div className="border-t border-border">
            <Pagination total={data.total} limit={p.limit} offset={p.offset} onOffsetChange={p.setOffset} />
          </div>
        ) : null}
      </Card>
      <ExecutionDrawer id={p.selectedId} onClose={() => p.select(null)} />
    </PageContainer>
  );
}
