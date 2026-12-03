"use client";

import { ApiScope, type AgentDTO } from "@iae/shared-types";
import { Bot, KeyRound, Plus, ShieldAlert, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Callout } from "@/components/ui/page";
import { EmptyState, ErrorState, LoadingBlock } from "@/components/ui/states";
import { useAgents, useCreateAgent, useIssueKey, useRevokeKey } from "@/hooks/use-governance";
import type { IssuedKeyDTO } from "@/lib/api";
import { formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";

function CreateAgentForm() {
  const create = useCreateAgent();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  return (
    <form
      className="grid gap-3 sm:grid-cols-[1fr_2fr_auto] sm:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        create.mutate(
          { name: name.trim(), description: description.trim() },
          {
            onSuccess: () => {
              setName("");
              setDescription("");
            },
          },
        );
      }}
    >
      <Field label="Name" htmlFor="ag-name" required>
        <Input id="ag-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="support-bot" required />
      </Field>
      <Field label="Description" htmlFor="ag-desc">
        <Input id="ag-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What this agent does" />
      </Field>
      <Button type="submit" variant="primary" loading={create.isPending} disabled={!name.trim()}>
        {!create.isPending ? <Plus /> : null}
        Create agent
      </Button>
      {create.error ? <ErrorState error={create.error} compact className="sm:col-span-3" /> : null}
    </form>
  );
}

const DEFAULT_SCOPES = ["actions:read", "actions:execute"];

function IssueKeyControls({ agent, onIssued }: { agent: AgentDTO; onIssued: (k: IssuedKeyDTO) => void }) {
  const issue = useIssueKey();
  const [scopes, setScopes] = useState<string[]>(DEFAULT_SCOPES);
  const toggle = (s: string) => setScopes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {ApiScope.options.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => toggle(s)}
            aria-pressed={scopes.includes(s)}
            className={cn(
              "rounded border px-1.5 py-0.5 font-mono text-[11px] transition-colors",
              scopes.includes(s) ? "border-primary/40 bg-primary-muted text-primary" : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {s}
          </button>
        ))}
        <Button
          size="xs"
          variant="secondary"
          loading={issue.isPending}
          disabled={scopes.length === 0}
          onClick={() => issue.mutate({ agentId: agent.id, scopes }, { onSuccess: onIssued })}
        >
          {!issue.isPending ? <KeyRound /> : null}
          Issue key
        </Button>
      </div>
      {issue.error ? <ErrorState error={issue.error} compact /> : null}
    </div>
  );
}

function AgentCard({ agent, onIssued }: { agent: AgentDTO; onIssued: (k: IssuedKeyDTO) => void }) {
  const revoke = useRevokeKey();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="size-4 text-subtle-foreground" />
          {agent.name}
          <span className="font-mono text-[10px] font-normal text-subtle-foreground">{agent.id}</span>
        </CardTitle>
        <span className="text-[11px] text-subtle-foreground">created {formatRelativeTime(agent.createdAt)}</span>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {agent.description ? <p className="text-xs text-muted-foreground">{agent.description}</p> : null}
        {agent.apiKeys.length === 0 ? (
          <p className="text-xs text-subtle-foreground">No API keys issued.</p>
        ) : (
          <ul className="divide-y divide-border/60 rounded-md border border-border">
            {agent.apiKeys.map((k) => (
              <li key={k.id} className="flex flex-wrap items-center gap-2 px-3 py-2">
                <span className={cn("font-mono text-xs", k.revokedAt && "text-subtle-foreground line-through")}>{k.prefix}…</span>
                <span className="flex flex-wrap gap-1">
                  {k.scopes.map((s) => (
                    <Badge key={s} tone="outline" mono>
                      {s}
                    </Badge>
                  ))}
                </span>
                <span className="ml-auto text-[11px] text-subtle-foreground">
                  {k.revokedAt ? `revoked ${formatRelativeTime(k.revokedAt)}` : `last used ${formatRelativeTime(k.lastUsedAt)}`}
                </span>
                {!k.revokedAt ? (
                  <Button
                    size="xs"
                    variant="danger-outline"
                    loading={revoke.isPending && revoke.variables === k.id}
                    onClick={() => revoke.mutate(k.id)}
                  >
                    <Trash2 />
                    Revoke
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        )}
        {revoke.error ? <ErrorState error={revoke.error} compact /> : null}
        <IssueKeyControls agent={agent} onIssued={onIssued} />
      </CardContent>
    </Card>
  );
}

/** Modal that shows a newly issued key exactly once. */
function IssuedKeyDialog({ issued, onClose }: { issued: IssuedKeyDTO | null; onClose: () => void }) {
  return (
    <Dialog open={Boolean(issued)} onOpenChange={(o) => (!o ? onClose() : undefined)}>
      <DialogContent title="API key issued" description="Copy it now — it will not be shown again.">
        {issued ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 rounded-md border border-border-strong bg-background p-2">
              <code className="min-w-0 flex-1 break-all font-mono text-xs text-foreground">{issued.key}</code>
              <CopyButton value={issued.key} label="Copy" size="xs" />
            </div>
            <Callout tone="warning" icon={<ShieldAlert />}>
              Only a hash is stored server-side. Store this key in your agent&apos;s secret manager; never commit it.
            </Callout>
            <p className="font-mono text-[11px] text-subtle-foreground">
              id {issued.id} · prefix {issued.prefix}
            </p>
            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={onClose}>
                I&apos;ve copied the key
              </Button>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function AgentsPanel() {
  const agents = useAgents();
  const [issued, setIssued] = useState<IssuedKeyDTO | null>(null);
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Create agent</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateAgentForm />
        </CardContent>
      </Card>
      {agents.error ? <ErrorState error={agents.error} onRetry={() => void agents.refetch()} /> : null}
      {agents.isLoading ? <LoadingBlock rows={4} /> : null}
      {agents.data?.items.length === 0 ? <EmptyState icon={Bot} title="No agents yet" description="Create an agent, then issue it a scoped API key." /> : null}
      <div className="grid gap-4 xl:grid-cols-2">
        {agents.data?.items.map((a) => (
          <AgentCard key={a.id} agent={a} onIssued={setIssued} />
        ))}
      </div>
      <IssuedKeyDialog issued={issued} onClose={() => setIssued(null)} />
    </div>
  );
}
