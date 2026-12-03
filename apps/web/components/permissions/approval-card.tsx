"use client";

import { Check, GitPullRequestArrow, ShieldAlert, X } from "lucide-react";
import type { ApprovalWithSubject } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/states";
import { useDecideApproval } from "@/hooks/use-governance";
import { formatRelativeTime, shortId } from "@/lib/format";

/** A single pending approval with approve / reject controls. */
export function ApprovalCard({ approval, onView }: { approval: ApprovalWithSubject; onView?: () => void }) {
  const decide = useDecideApproval();
  const isPublish = approval.subject === "workflow_publish";
  const Icon = isPublish ? GitPullRequestArrow : ShieldAlert;
  const pendingDecision = decide.isPending ? decide.variables?.decision : null;
  return (
    <div className="flex flex-col gap-2 rounded-md border border-warning/30 bg-warning-muted/50 p-3">
      <div className="flex flex-wrap items-start gap-3">
        <Icon className="mt-0.5 size-4 shrink-0 text-warning" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-medium text-foreground">
              {isPublish ? "Repaired workflow awaiting approval" : "Execution awaiting approval"}
            </span>
            <Badge tone="outline" mono>
              {approval.actionKey}
            </Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{approval.reason}</p>
          <p className="mt-1 font-mono text-[10px] text-subtle-foreground">
            approval {shortId(approval.id)}
            {approval.subjectId ? ` · ${approval.subject} ${shortId(approval.subjectId)}` : ""} · requested {formatRelativeTime(approval.requestedAt)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {onView ? (
            <Button size="xs" variant="ghost" onClick={onView}>
              View
            </Button>
          ) : null}
          <Button
            size="xs"
            variant="danger-outline"
            loading={pendingDecision === "reject"}
            disabled={decide.isPending}
            onClick={() => decide.mutate({ id: approval.id, decision: "reject" })}
          >
            {pendingDecision !== "reject" ? <X /> : null}
            Reject
          </Button>
          <Button
            size="xs"
            variant="primary"
            loading={pendingDecision === "approve"}
            disabled={decide.isPending}
            onClick={() => decide.mutate({ id: approval.id, decision: "approve" })}
          >
            {pendingDecision !== "approve" ? <Check /> : null}
            Approve
          </Button>
        </div>
      </div>
      {decide.error ? <ErrorState error={decide.error} compact /> : null}
    </div>
  );
}
