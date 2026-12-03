import type { EvidenceDTO, ExecutionReceipt } from "@iae/shared-types";
import { ShieldCheck, ShieldX } from "lucide-react";
import { CheckCircle2, CircleDashed, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EnvironmentBadge, StatusBadge } from "@/components/ui/badges";
import { CopyableId } from "@/components/ui/copy-button";
import { JsonViewer } from "@/components/ui/json-viewer";
import { KeyValueList } from "@/components/ui/misc";
import { EmptyState } from "@/components/ui/states";
import { formatDateTime, formatDuration, formatUsd, humanize } from "@/lib/format";

function EvidenceItem({ e }: { e: EvidenceDTO }) {
  const Icon = e.type === "none" ? CircleDashed : e.confirmed ? CheckCircle2 : XCircle;
  return (
    <li className="rounded-md border border-border bg-background px-3 py-2">
      <div className="flex items-center gap-2">
        <Icon className={e.confirmed ? "size-3.5 text-success" : e.type === "none" ? "size-3.5 text-subtle-foreground" : "size-3.5 text-danger"} />
        <span className="font-mono text-xs text-foreground">{e.type}</span>
        <Badge tone={e.confirmed ? "success" : "danger"} className="ml-auto">
          {e.confirmed ? "confirmed" : "not confirmed"}
        </Badge>
      </div>
      {e.details && Object.keys(e.details).length > 0 ? (
        <JsonViewer value={e.details} copyable={false} className="mt-2 border-border/60" maxHeightClass="max-h-40" defaultDepth={2} />
      ) : null}
    </li>
  );
}

export function EvidenceList({ evidence }: { evidence: EvidenceDTO[] }) {
  if (evidence.length === 0) {
    return <EmptyState compact title="No evidence recorded" description="Without evidence an outcome is reported as UNKNOWN, never as success." />;
  }
  return (
    <ul className="flex flex-col gap-1.5">
      {evidence.map((e, i) => (
        <EvidenceItem key={`${e.type}-${i}`} e={e} />
      ))}
    </ul>
  );
}

/** Cryptographic execution receipt: hash, strategy, cost, duration, failure class, evidence. */
export function ReceiptView({ receipt, hashValid }: { receipt: ExecutionReceipt; hashValid?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={receipt.status} />
        <EnvironmentBadge environment={receipt.environment} />
        <Badge tone="outline" mono>
          {receipt.strategy}
        </Badge>
        {receipt.failureClass ? <Badge tone="danger">failure: {humanize(receipt.failureClass)}</Badge> : null}
        {hashValid === true ? (
          <Badge tone="success">
            <ShieldCheck />
            receipt hash verified
          </Badge>
        ) : hashValid === false ? (
          <Badge tone="danger">
            <ShieldX />
            receipt hash mismatch
          </Badge>
        ) : null}
      </div>
      <KeyValueList
        columns={2}
        items={[
          { label: "Receipt hash", value: <CopyableId value={receipt.receiptHash} display={receipt.receiptHash.slice(0, 24) + "…"} /> },
          { label: "Execution", value: <CopyableId value={receipt.executionId} /> },
          { label: "Action", value: receipt.actionKey, mono: true },
          { label: "Workflow version", value: receipt.workflowVersion !== null ? `v${receipt.workflowVersion}` : "—", mono: true },
          { label: "Cost", value: formatUsd(receipt.executionCost), mono: true },
          { label: "Estimated cost", value: formatUsd(receipt.estimatedCost), mono: true },
          { label: "Duration", value: formatDuration(receipt.durationMs), mono: true },
          { label: "Attempts", value: receipt.attempts, mono: true },
          { label: "Model calls", value: receipt.modelCalls, mono: true },
          { label: "Idempotency key", value: receipt.idempotencyKey ?? "—", mono: true },
          { label: "Issued", value: formatDateTime(receipt.issuedAt) },
        ]}
      />
      {receipt.error ? (
        <div className="rounded-md border border-danger/30 bg-danger-muted px-3 py-2 font-mono text-xs text-danger">{receipt.error}</div>
      ) : null}
      <div>
        <h4 className="mb-2 text-xs font-medium text-foreground">Evidence</h4>
        <EvidenceList evidence={receipt.evidence} />
      </div>
    </div>
  );
}
