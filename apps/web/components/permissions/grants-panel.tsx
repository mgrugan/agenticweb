"use client";

import type { PermissionGrantDTO } from "@iae/shared-types";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { EnvironmentBadge, StatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { useAgents, useCreateGrant, useDeleteGrant, usePermissions } from "@/hooks/use-governance";
import { formatRelativeTime } from "@/lib/format";

function CreateGrantForm() {
  const agents = useAgents();
  const create = useCreateGrant();
  const [agentId, setAgentId] = useState("");
  const [pattern, setPattern] = useState("");
  const [effect, setEffect] = useState<PermissionGrantDTO["effect"]>("allow");
  const [environment, setEnvironment] = useState<PermissionGrantDTO["environment"]>("sandbox");

  return (
    <form
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr_160px_140px_auto] lg:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        create.mutate(
          { agentId: agentId || null, actionPattern: pattern.trim(), effect, environment },
          { onSuccess: () => setPattern("") },
        );
      }}
    >
      <Field label="Agent" htmlFor="g-agent">
        <Select
          id="g-agent"
          value={agentId}
          onValueChange={setAgentId}
          options={[{ value: "", label: "All agents (org-wide)" }, ...(agents.data?.items ?? []).map((a) => ({ value: a.id, label: a.name }))]}
        />
      </Field>
      <Field label="Action pattern" htmlFor="g-pattern" hint="Glob over action keys, e.g. commerce.orders.*">
        <Input id="g-pattern" className="font-mono" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="commerce.orders.*" required />
      </Field>
      <Field label="Effect" htmlFor="g-effect">
        <Select
          id="g-effect"
          value={effect}
          onValueChange={(v) => setEffect(v === "deny" ? "deny" : v === "require_approval" ? "require_approval" : "allow")}
          options={[
            { value: "allow", label: "allow" },
            { value: "deny", label: "deny" },
            { value: "require_approval", label: "require approval" },
          ]}
        />
      </Field>
      <Field label="Environment" htmlFor="g-env">
        <Select
          id="g-env"
          value={environment}
          onValueChange={(v) => setEnvironment(v === "production" ? "production" : v === "any" ? "any" : "sandbox")}
          options={[
            { value: "sandbox", label: "sandbox" },
            { value: "production", label: "production" },
            { value: "any", label: "any" },
          ]}
        />
      </Field>
      <Button type="submit" variant="primary" size="md" loading={create.isPending} disabled={!pattern.trim()} className="lg:mb-[1px]">
        {!create.isPending ? <Plus /> : null}
        Add grant
      </Button>
      {create.error ? <ErrorState error={create.error} compact className="sm:col-span-2 lg:col-span-5" /> : null}
    </form>
  );
}

export function GrantsPanel() {
  const grants = usePermissions();
  const del = useDeleteGrant();
  const columns: Column<PermissionGrantDTO>[] = [
    {
      id: "agent",
      header: "Agent",
      cell: (g) => <span className="text-xs text-foreground">{g.agentName ?? <span className="text-muted-foreground">all agents</span>}</span>,
    },
    { id: "pattern", header: "Action pattern", cell: (g) => <span className="font-mono text-xs">{g.actionPattern}</span>, sortValue: (g) => g.actionPattern },
    { id: "effect", header: "Effect", cell: (g) => <StatusBadge status={g.effect} /> },
    { id: "env", header: "Environment", cell: (g) => <EnvironmentBadge environment={g.environment} /> },
    {
      id: "created",
      header: "Created",
      align: "right",
      cell: (g) => <span className="text-xs text-muted-foreground">{formatRelativeTime(g.createdAt)}</span>,
      hideBelow: "sm",
    },
    {
      id: "del",
      header: "",
      align: "right",
      cell: (g) => (
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Delete grant"
          loading={del.isPending && del.variables === g.id}
          onClick={() => del.mutate(g.id)}
        >
          {!(del.isPending && del.variables === g.id) ? <Trash2 /> : null}
        </Button>
      ),
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Create grant</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateGrantForm />
        </CardContent>
      </Card>
      {grants.error ? <ErrorState error={grants.error} onRetry={() => void grants.refetch()} /> : null}
      {del.error ? <ErrorState error={del.error} compact /> : null}
      <Card className="overflow-hidden">
        <DataTable
          columns={columns}
          rows={grants.data?.items}
          loading={grants.isLoading}
          rowKey={(g) => g.id}
          empty={<EmptyState compact title="No grants" description="Without grants, agents fall back to default policy (deny for production writes)." />}
        />
      </Card>
    </div>
  );
}
