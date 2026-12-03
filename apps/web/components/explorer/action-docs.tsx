import type { ActionDetailDTO } from "@iae/shared-types";
import { KeyRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProvenanceBadge, SideEffectBadge } from "@/components/ui/badges";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CopyableId } from "@/components/ui/copy-button";
import { KeyValueList } from "@/components/ui/misc";
import { ReliabilityPair } from "@/components/ui/reliability";
import { SchemaTable } from "@/components/ui/schema-table";
import { formatDate, formatPercent, formatRelativeTime } from "@/lib/format";

/** Documentation tab: description, schemas, permissions, execution and verification method. */
export function ActionDocs({ action }: { action: ActionDetailDTO }) {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="flex flex-col gap-4 xl:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-line text-[13px] leading-6 text-muted-foreground">{action.description || "No description."}</p>
          </CardContent>
        </Card>
        <SchemaTable schema={action.inputSchema} title="Input schema" />
        <SchemaTable schema={action.outputSchema} title="Output schema" />
      </div>
      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Contract</CardTitle>
          </CardHeader>
          <CardContent>
            <KeyValueList
              items={[
                { label: "ID", value: <CopyableId value={action.id} /> },
                { label: "Service", value: action.serviceSlug, mono: true },
                { label: "Category", value: action.category },
                { label: "Execution method", value: action.executionMethod, mono: true },
                { label: "Verification method", value: action.verificationMethod, mono: true },
                { label: "Side effect", value: <SideEffectBadge sideEffect={action.sideEffect} /> },
                { label: "Confidence", value: formatPercent(action.confidence), mono: true },
                { label: "Last validated", value: formatRelativeTime(action.lastValidatedAt) },
                { label: "Indexed", value: formatDate(action.createdAt) },
                { label: "Provenance", value: <ProvenanceBadge provenance={action.provenance} /> },
              ]}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Required permissions</CardTitle>
          </CardHeader>
          <CardContent>
            {action.requiredPermissions.length === 0 ? (
              <p className="text-xs text-muted-foreground">No special permissions required.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {action.requiredPermissions.map((p) => (
                  <Badge key={p} tone="outline" mono>
                    <KeyRound />
                    {p}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Reliability</CardTitle>
          </CardHeader>
          <CardContent>
            <ReliabilityPair production={action.production} sandbox={action.sandbox} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
