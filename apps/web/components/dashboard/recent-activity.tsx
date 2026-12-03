"use client";

import { ArrowRight, ShieldAlert } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { StatusBadge } from "@/components/ui/badges";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, LoadingBlock } from "@/components/ui/states";
import { useDiscoveryJobs } from "@/hooks/use-discovery";
import { useExecutions } from "@/hooks/use-executions";
import { useApprovals } from "@/hooks/use-governance";
import { formatRelativeTime, formatUsd } from "@/lib/format";

function PanelLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
      {children}
      <ArrowRight className="size-3" />
    </Link>
  );
}

/** Three compact feeds: discovery jobs, executions, pending approvals. */
export function RecentActivity() {
  const jobs = useDiscoveryJobs();
  const execs = useExecutions({ limit: 6 });
  const approvals = useApprovals("pending");

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Recent discovery jobs</CardTitle>
          <PanelLink href="/discovery">All jobs</PanelLink>
        </CardHeader>
        <ul className="divide-y divide-border/60">
          {jobs.isLoading ? <LoadingBlock className="p-4" /> : null}
          {jobs.data?.items.length === 0 ? <EmptyState compact title="No discovery jobs yet" /> : null}
          {jobs.data?.items.slice(0, 6).map((j) => (
            <li key={j.id}>
              <Link href={`/discovery/${j.id}`} className="flex items-center justify-between gap-3 px-4 py-2 hover:bg-surface-2/60">
                <span className="min-w-0">
                  <span className="block truncate font-mono text-xs text-foreground">{j.serviceSlug}</span>
                  <span className="text-[11px] text-subtle-foreground">
                    {j.stage} · {j.candidatesVerified}/{j.candidatesFound} verified · {formatUsd(j.costUsd)}
                  </span>
                </span>
                <StatusBadge status={j.status} />
              </Link>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent executions</CardTitle>
          <PanelLink href="/executions">All executions</PanelLink>
        </CardHeader>
        <ul className="divide-y divide-border/60">
          {execs.isLoading ? <LoadingBlock className="p-4" /> : null}
          {execs.data?.items.length === 0 ? <EmptyState compact title="No executions yet" /> : null}
          {execs.data?.items.slice(0, 6).map((e) => (
            <li key={e.id}>
              <Link href={`/executions?id=${e.id}`} className="flex items-center justify-between gap-3 px-4 py-2 hover:bg-surface-2/60">
                <span className="min-w-0">
                  <span className="block truncate font-mono text-xs text-foreground">{e.actionKey}</span>
                  <span className="text-[11px] text-subtle-foreground">
                    {e.strategy} · {formatUsd(e.costUsd)} · {formatRelativeTime(e.createdAt)}
                  </span>
                </span>
                <StatusBadge status={e.status} />
              </Link>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Pending approvals</CardTitle>
          <PanelLink href="/permissions">Review</PanelLink>
        </CardHeader>
        <ul className="divide-y divide-border/60">
          {approvals.isLoading ? <LoadingBlock className="p-4" /> : null}
          {approvals.data?.items.length === 0 ? (
            <EmptyState compact icon={ShieldAlert} title="Nothing awaiting approval" />
          ) : null}
          {approvals.data?.items.slice(0, 6).map((a) => (
            <li key={a.id}>
              <Link
                href={a.subject === "workflow_publish" ? "/workflows" : "/permissions"}
                className="flex items-center justify-between gap-3 px-4 py-2 hover:bg-surface-2/60"
              >
                <span className="min-w-0">
                  <span className="block truncate font-mono text-xs text-foreground">{a.actionKey}</span>
                  <span className="block truncate text-[11px] text-subtle-foreground">
                    {a.subject === "workflow_publish" ? "Workflow publish" : "Execution"} · {a.reason}
                  </span>
                </span>
                <StatusBadge status={a.status} />
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
