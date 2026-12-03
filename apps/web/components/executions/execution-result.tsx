import type { ExecutionResultDTO } from "@iae/shared-types";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/badges";
import { CopyableId } from "@/components/ui/copy-button";
import { JsonViewer } from "@/components/ui/json-viewer";
import { Callout } from "@/components/ui/page";
import { formatDuration, formatUsd } from "@/lib/format";
import { ReceiptView } from "./receipt-view";

/** Result of POST /v1/executions: status line, receipt and output. */
export function ExecutionResult({ result, hashValid }: { result: ExecutionResultDTO; hashValid?: boolean }) {
  const e = result.execution;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-background px-3 py-2">
        <StatusBadge status={e.status} />
        <CopyableId value={e.id} />
        <span className="font-mono text-xs text-muted-foreground">
          {formatDuration(e.durationMs)} · {formatUsd(e.costUsd)} · {e.strategy}
        </span>
        <Link href={`/executions?id=${e.id}`} className="ml-auto text-xs text-primary hover:underline">
          Open in Executions →
        </Link>
      </div>
      {e.status === "APPROVAL_REQUIRED" ? (
        <Callout tone="warning" icon={<ShieldAlert />} title="Human approval required">
          This action has an irreversible side effect or is gated by policy. Approve it under{" "}
          <Link href="/permissions" className="text-primary hover:underline">
            Permissions → Pending approvals
          </Link>
          , then re-run with the approval id.
        </Callout>
      ) : null}
      {e.status === "UNKNOWN" ? (
        <Callout tone="warning" title="Outcome could not be verified">
          The engine could not confirm the outcome with evidence, so it is reported as UNKNOWN rather than success.
        </Callout>
      ) : null}
      {result.receipt ? <ReceiptView receipt={result.receipt} hashValid={hashValid} /> : null}
      <JsonViewer value={result.output} title="Output" defaultDepth={3} />
    </div>
  );
}
