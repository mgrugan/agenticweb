"use client";

import type { ServiceDTO } from "@iae/shared-types";
import { useState } from "react";
import { ProvenanceBadge } from "@/components/ui/badges";
import { DataTable, type Column } from "@/components/ui/data-table";
import { EmptyState, ErrorState } from "@/components/ui/states";
import { Switch } from "@/components/ui/switch";
import { useServices, useSetServiceAuthorization } from "@/hooks/use-services";

/** Indexed services with an admin toggle for recorded authorization (discovery requires it). */
export function ServicesAuthorization() {
  const services = useServices();
  const setAuth = useSetServiceAuthorization();
  const [note, setNote] = useState("");

  const columns: Column<ServiceDTO>[] = [
    {
      id: "name",
      header: "Service",
      cell: (s) => (
        <div className="min-w-0">
          <span className="block text-[13px] text-foreground">{s.name}</span>
          <span className="block truncate font-mono text-[11px] text-subtle-foreground">{s.baseUrl}</span>
        </div>
      ),
    },
    { id: "slug", header: "Slug", cell: (s) => <span className="font-mono text-xs">{s.slug}</span>, hideBelow: "sm" },
    { id: "type", header: "Target", cell: (s) => <span className="font-mono text-xs text-muted-foreground">{s.targetType}</span>, hideBelow: "md" },
    { id: "actions", header: "Actions", align: "right", cell: (s) => <span className="font-mono text-xs">{s.actionCount}</span> },
    { id: "prov", header: "Provenance", cell: (s) => <ProvenanceBadge provenance={s.provenance} />, hideBelow: "lg" },
    {
      id: "note",
      header: "Authorization note",
      cell: (s) => <span className="block max-w-56 truncate text-xs text-muted-foreground">{s.authorizationNote ?? "—"}</span>,
      hideBelow: "xl",
    },
    {
      id: "auth",
      header: "Authorized",
      align: "right",
      cell: (s) => (
        <Switch
          aria-label={`Authorize ${s.name}`}
          checked={s.authorized}
          disabled={setAuth.isPending && setAuth.variables?.id === s.id}
          onCheckedChange={(c) => setAuth.mutate({ id: s.id, authorized: c, note: note.trim() || s.authorizationNote })}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1 px-4 pt-3">
        <label htmlFor="auth-note" className="text-xs text-muted-foreground">
          Note recorded with the next authorization change (who authorized exploration and on what basis)
        </label>
        <input
          id="auth-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Owned by Acme Labs; sandbox credentials provided by vendor"
          className="h-8 w-full rounded-md border border-input bg-background px-2.5 text-[13px] placeholder:text-subtle-foreground focus:border-ring focus:outline-none"
        />
      </div>
      {services.error ? <ErrorState error={services.error} onRetry={() => void services.refetch()} className="mx-4" /> : null}
      {setAuth.error ? <ErrorState error={setAuth.error} compact className="mx-4" /> : null}
      <DataTable
        columns={columns}
        rows={services.data?.items}
        loading={services.isLoading}
        rowKey={(s) => s.id}
        empty={<EmptyState compact title="No services indexed" />}
      />
    </div>
  );
}
