"use client";

import { Bot, ClipboardList, ShieldAlert, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PageContainer, PageHeader } from "@/components/ui/page";
import { EmptyState, ErrorState, LoadingBlock } from "@/components/ui/states";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useApprovals, useAuditLogs } from "@/hooks/use-governance";
import { AgentsPanel } from "./agents-panel";
import { ApprovalCard } from "./approval-card";
import { AuditLogTable } from "./audit-log-table";
import { GrantsPanel } from "./grants-panel";

function ApprovalsPanel() {
  const q = useApprovals("pending");
  if (q.error) return <ErrorState error={q.error} onRetry={() => void q.refetch()} />;
  if (q.isLoading) return <LoadingBlock rows={3} />;
  const items = q.data?.items ?? [];
  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShieldCheck}
        title="No pending approvals"
        description="Irreversible executions and repaired workflow publications will wait here for a human decision."
      />
    );
  }
  return (
    <div className="flex flex-col gap-2">
      {items.map((a) => (
        <ApprovalCard key={a.id} approval={a} />
      ))}
    </div>
  );
}

function AuditPanel() {
  const q = useAuditLogs();
  return (
    <>
      {q.error ? <ErrorState error={q.error} onRetry={() => void q.refetch()} /> : null}
      <Card className="overflow-hidden">
        <AuditLogTable logs={q.data?.items} loading={q.isLoading} />
      </Card>
    </>
  );
}

export function PermissionsView() {
  const pending = useApprovals("pending");
  const count = pending.data?.items.length ?? 0;
  return (
    <PageContainer>
      <PageHeader
        title="Permissions"
        description="Policy grants per agent and environment, scoped API keys, human approvals and a tamper-evident audit trail."
      />
      <Tabs defaultValue={count > 0 ? "approvals" : "grants"} key={pending.isLoading ? "loading" : "ready"}>
        <TabsList>
          <TabsTrigger value="approvals">
            <ShieldAlert />
            Pending approvals
            {count > 0 ? <span className="rounded bg-warning-muted px-1 font-mono text-[10px] text-warning">{count}</span> : null}
          </TabsTrigger>
          <TabsTrigger value="grants">
            <ShieldCheck />
            Grants
          </TabsTrigger>
          <TabsTrigger value="agents">
            <Bot />
            Agents & API keys
          </TabsTrigger>
          <TabsTrigger value="audit">
            <ClipboardList />
            Audit log
          </TabsTrigger>
        </TabsList>
        <TabsContent value="approvals">
          <ApprovalsPanel />
        </TabsContent>
        <TabsContent value="grants">
          <GrantsPanel />
        </TabsContent>
        <TabsContent value="agents">
          <AgentsPanel />
        </TabsContent>
        <TabsContent value="audit">
          <AuditPanel />
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
