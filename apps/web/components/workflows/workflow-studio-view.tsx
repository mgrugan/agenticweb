"use client";

import { Code2, ExternalLink, GitBranch, Workflow } from "lucide-react";
import Link from "next/link";
import { ApprovalCard } from "@/components/permissions/approval-card";
import { SideEffectBadge, StatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { PageContainer, PageHeader, Section } from "@/components/ui/page";
import { Select } from "@/components/ui/select";
import { EmptyState, ErrorState, LoadingBlock } from "@/components/ui/states";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWorkflowStudio } from "@/hooks/use-workflow-studio";
import { WorkflowEditor } from "./workflow-editor";
import { WorkflowInspector } from "./workflow-inspector";
import { WorkflowVersionsTable } from "./workflow-versions-table";

export function WorkflowStudioView() {
  const s = useWorkflowStudio();
  const a = s.action.data;
  const actionOptions = (s.actions.data?.items ?? []).map((x) => ({ value: x.key, label: x.key }));
  if (s.actionKey && !actionOptions.some((o) => o.value === s.actionKey)) {
    actionOptions.unshift({ value: s.actionKey, label: s.actionKey });
  }

  return (
    <PageContainer>
      <PageHeader
        title="Workflow Studio"
        description="Inspect compiled workflow versions, validate definitions, approve repaired workflows and roll back to any immutable version."
        actions={
          <div className="w-full sm:w-80">
            <Select
              aria-label="Action"
              value={s.actionKey}
              onValueChange={s.selectAction}
              placeholder={s.actions.isLoading ? "Loading actions…" : "Select an action"}
              options={actionOptions}
            />
          </div>
        }
      />

      {s.publishApprovals.length > 0 ? (
        <Section title="Awaiting approval" description="Repaired or newly compiled workflows are not served until a human approves them.">
          <div className="flex flex-col gap-2">
            {s.publishApprovals.map((ap) => (
              <ApprovalCard key={ap.id} approval={ap} onView={() => s.selectAction(ap.actionKey)} />
            ))}
          </div>
        </Section>
      ) : null}

      {s.actions.error ? <ErrorState error={s.actions.error} onRetry={() => void s.actions.refetch()} /> : null}
      {s.action.error ? <ErrorState error={s.action.error} onRetry={() => void s.action.refetch()} /> : null}
      {s.activateError ? <ErrorState error={s.activateError} compact /> : null}

      {!s.actionKey && !s.actions.isLoading ? (
        <EmptyState icon={Workflow} title="No actions to inspect" description="Discover a service first; compiled workflows appear here." />
      ) : null}
      {s.action.isLoading ? <LoadingBlock rows={5} /> : null}

      {a ? (
        <>
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="flex min-w-0 items-center gap-2">
                <span className="truncate font-mono">{a.key}</span>
                <StatusBadge status={a.status} />
                <SideEffectBadge sideEffect={a.sideEffect} />
              </CardTitle>
              <Button variant="ghost" size="xs" asChild>
                <Link href={`/actions/${encodeURIComponent(a.key)}`}>
                  Action detail
                  <ExternalLink />
                </Link>
              </Button>
            </CardHeader>
            <WorkflowVersionsTable
              versions={s.versions}
              selectedId={s.selected?.id}
              onSelect={s.selectVersion}
              onActivate={s.activate}
              activatingId={s.activatingId}
            />
          </Card>

          {s.selected ? (
            <Tabs defaultValue="steps">
              <TabsList>
                <TabsTrigger value="steps">
                  <GitBranch />
                  Steps
                </TabsTrigger>
                <TabsTrigger value="editor">
                  <Code2 />
                  Validate JSON
                </TabsTrigger>
              </TabsList>
              <TabsContent value="steps">
                <WorkflowInspector version={s.selected} />
              </TabsContent>
              <TabsContent value="editor">
                <WorkflowEditor
                  value={s.draft}
                  onChange={s.setDraft}
                  onValidate={s.validate}
                  onReset={s.resetDraft}
                  dirty={s.dirty}
                  parseError={s.parseError}
                  validating={s.validating}
                  result={s.validation}
                  error={s.validationError}
                  versionLabel={`v${s.selected.version}`}
                />
              </TabsContent>
            </Tabs>
          ) : null}
        </>
      ) : null}
    </PageContainer>
  );
}
