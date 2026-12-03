"use client";

import type { ActionDetailDTO, WorkflowVersionDTO } from "@iae/shared-types";
import { ArrowLeft, BookOpen, GitBranch, LineChart, ListChecks, Play } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExecutionsTable } from "@/components/executions/executions-table";
import { Badge } from "@/components/ui/badge";
import { ProvenanceBadge, SideEffectBadge, StatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { EmptyState, ErrorState, LoadingBlock } from "@/components/ui/states";
import { KpiGrid, KpiTile } from "@/components/ui/stats";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WorkflowInspector } from "@/components/workflows/workflow-inspector";
import { WorkflowVersionsTable } from "@/components/workflows/workflow-versions-table";
import { useAction } from "@/hooks/use-actions";
import { formatDuration, formatNumber, formatPercent, formatUsd } from "@/lib/format";
import { ActionDocs } from "./action-docs";
import { ActionPerformance } from "./action-performance";
import { TestExecutionForm } from "./test-execution-form";

function ActionKpis({ a }: { a: ActionDetailDTO }) {
  return (
    <KpiGrid className="lg:grid-cols-5">
      <KpiTile label="Executions" value={formatNumber(a.executionCount)} />
      <KpiTile
        label="Success (prod)"
        value={formatPercent(a.production.successRate)}
        sub={`Wilson lower ${formatPercent(a.production.wilsonLower)}`}
      />
      <KpiTile label="Success (sandbox)" value={formatPercent(a.sandbox.successRate)} sub={`n=${a.sandbox.total}`} />
      <KpiTile label="Avg latency" value={formatDuration(a.avgLatencyMs)} />
      <KpiTile label="Avg cost" value={formatUsd(a.avgCostUsd)} />
    </KpiGrid>
  );
}

function WorkflowsTab({ a }: { a: ActionDetailDTO }) {
  const initial = a.workflows.find((w) => w.id === a.currentWorkflowId) ?? a.workflows[0] ?? null;
  const [selected, setSelected] = useState<WorkflowVersionDTO | null>(initial);
  const current = a.workflows.find((w) => w.id === selected?.id) ?? initial;
  return (
    <div className="flex flex-col gap-4">
      <Card className="overflow-hidden">
        <WorkflowVersionsTable versions={a.workflows} selectedId={current?.id} onSelect={setSelected} />
      </Card>
      {current ? <WorkflowInspector version={current} /> : null}
      <div className="flex justify-end">
        <Button variant="secondary" size="sm" asChild>
          <Link href={`/workflows?action=${encodeURIComponent(a.key)}`}>
            <GitBranch />
            Open in Workflow Studio
          </Link>
        </Button>
      </div>
    </div>
  );
}

export function ActionDetailView({ actionKey }: { actionKey: string }) {
  const q = useAction(actionKey);
  const router = useRouter();
  const [tab, setTab] = useState("docs");
  const a = q.data;

  return (
    <PageContainer>
      <div>
        <Button variant="ghost" size="xs" asChild className="-ml-2">
          <Link href="/actions">
            <ArrowLeft />
            Action Explorer
          </Link>
        </Button>
      </div>
      {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}
      {!a && q.isLoading ? <LoadingBlock rows={6} /> : null}
      {a ? (
        <>
          <PageHeader
            title={
              <span className="flex items-center gap-2 font-mono">
                {a.key}
                <CopyButton value={a.key} />
              </span>
            }
            description={a.name}
            meta={
              <>
                <StatusBadge status={a.status} />
                <SideEffectBadge sideEffect={a.sideEffect} />
                <Badge tone="outline" mono>
                  {a.currentVersion !== null ? `v${a.currentVersion}` : "no active version"}
                </Badge>
                <Badge tone="outline" mono>
                  {a.executionMethod}
                </Badge>
                <ProvenanceBadge provenance={a.provenance} />
              </>
            }
            actions={
              <Button variant="primary" size="sm" onClick={() => setTab("test")}>
                <Play />
                Test execution
              </Button>
            }
          />
          <ActionKpis a={a} />
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="docs">
                <BookOpen />
                Documentation
              </TabsTrigger>
              <TabsTrigger value="workflows">
                <GitBranch />
                Workflows
                <span className="font-mono text-[10px] text-subtle-foreground">{a.workflows.length}</span>
              </TabsTrigger>
              <TabsTrigger value="performance">
                <LineChart />
                Performance
              </TabsTrigger>
              <TabsTrigger value="executions">
                <ListChecks />
                Recent executions
              </TabsTrigger>
              <TabsTrigger value="test">
                <Play />
                Test
              </TabsTrigger>
            </TabsList>
            <TabsContent value="docs">
              <ActionDocs action={a} />
            </TabsContent>
            <TabsContent value="workflows">
              <WorkflowsTab a={a} />
            </TabsContent>
            <TabsContent value="performance">
              <ActionPerformance performance={a.performance} />
            </TabsContent>
            <TabsContent value="executions">
              <Card className="overflow-hidden">
                <ExecutionsTable
                  rows={a.recentExecutions}
                  onSelect={(e) => router.push(`/executions?id=${e.id}`)}
                  empty={<EmptyState compact title="No executions yet" description="Use the Test tab to run this action." />}
                />
              </Card>
            </TabsContent>
            <TabsContent value="test">
              <TestExecutionForm action={a} />
            </TabsContent>
          </Tabs>
        </>
      ) : null}
    </PageContainer>
  );
}
