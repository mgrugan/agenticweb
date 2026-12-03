"use client";

import type { WorkflowVersionDTO } from "@iae/shared-types";
import { Badge } from "@/components/ui/badge";
import { SideEffectBadge, StatusBadge } from "@/components/ui/badges";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonViewer } from "@/components/ui/json-viewer";
import { ReliabilityPair } from "@/components/ui/reliability";
import { summarizeWorkflow } from "@/lib/workflow";
import { WorkflowSteps } from "./workflow-steps";

/** Step visualization + metadata + raw JSON for one workflow version. */
export function WorkflowInspector({ version }: { version: WorkflowVersionDTO }) {
  const summary = summarizeWorkflow(version.definition);
  return (
    <div className="grid gap-4 xl:grid-cols-5">
      <Card className="xl:col-span-3">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Steps
            <span className="font-mono text-xs text-subtle-foreground">v{version.version}</span>
          </CardTitle>
          <div className="flex items-center gap-1.5">
            <StatusBadge status={version.status} />
            {summary.sideEffect ? <SideEffectBadge sideEffect={summary.sideEffect} /> : null}
          </div>
        </CardHeader>
        <CardContent>
          {summary.description ? <p className="mb-3 text-xs text-muted-foreground">{summary.description}</p> : null}
          {summary.inputs.length > 0 ? (
            <div className="mb-4 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] uppercase tracking-wide text-subtle-foreground">inputs</span>
              {summary.inputs.map((i) => (
                <Badge key={i} tone="outline" mono>
                  $input.{i}
                </Badge>
              ))}
            </div>
          ) : null}
          <WorkflowSteps steps={(version.definition as { steps?: unknown } | null)?.steps} />
        </CardContent>
      </Card>
      <div className="flex flex-col gap-4 xl:col-span-2">
        <ReliabilityPair production={version.production} sandbox={version.sandbox} />
        <JsonViewer value={version.definition} title="definition.json" defaultDepth={2} maxHeightClass="max-h-[560px]" />
      </div>
    </div>
  );
}
