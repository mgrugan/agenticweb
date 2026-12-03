"use client";

import type { ActionDTO, AnalyticsDTO, ApprovalDTO, DiscoveryJobDTO, ExecutionDTO, ExecutionResultDTO, ServiceDTO } from "@iae/shared-types";
import { useCallback, useEffect, useState } from "react";

/** Browser requests go through the Next.js proxy, which attaches the API key on the server. */
async function call<T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T> {
  const res = await fetch(`/api/iae${path}`, {
    method,
    headers: body === undefined ? {} : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
  if (!res.ok) throw new Error(data?.error?.message ?? `Request failed (${res.status})`);
  return data as T;
}

type List<T> = { items: T[] };

export const api = {
  stats: () => call<AnalyticsDTO>("GET", "/v1/analytics"),
  services: () => call<List<ServiceDTO>>("GET", "/v1/services"),
  actions: () => call<List<ActionDTO>>("GET", "/v1/actions?limit=200"),
  runs: () => call<List<ExecutionDTO>>("GET", "/v1/executions?source=api&limit=10"),
  run: (action: string, inputs: Record<string, unknown>) =>
    call<ExecutionResultDTO>("POST", "/v1/executions", { action, inputs, constraints: { environment: "sandbox" } }),
  approvals: () => call<List<ApprovalDTO>>("GET", "/v1/approvals?status=pending"),
  decide: (id: string, choice: "approve" | "reject") => call<ApprovalDTO>("POST", `/v1/approvals/${id}/${choice}`, {}),
  discover: (serviceSlug: string) =>
    call<DiscoveryJobDTO>("POST", "/v1/discovery/jobs", { serviceId: serviceSlug, mode: "sandbox", modelProvider: "deterministic", maxComputeBudgetUsd: 1 }),
  discoveryJob: (id: string) => call<DiscoveryJobDTO>("GET", `/v1/discovery/jobs/${id}`),
};

/** Load data, optionally refreshing on an interval. */
export function useData<T>(load: () => Promise<T>, refreshMs = 0) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(() => {
    load().then(
      (d) => {
        setData(d);
        setError(null);
      },
      (e: unknown) => setError(e instanceof Error ? e.message : "Something went wrong"),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    reload();
    if (!refreshMs) return;
    const t = setInterval(reload, refreshMs);
    return () => clearInterval(t);
  }, [reload, refreshMs]);
  return { data, error, reload };
}

const RUN_LABELS: Record<string, string> = {
  VERIFIED_SUCCESS: "Succeeded",
  FAILED: "Failed",
  APPROVAL_REQUIRED: "Needs approval",
  QUEUED: "Running",
  RUNNING: "Running",
  UNKNOWN: "Unclear",
};
export const runLabel = (status: string) => RUN_LABELS[status] ?? status;
export const runTone = (status: string) => (status === "VERIFIED_SUCCESS" ? "good" : status === "FAILED" ? "bad" : "neutral");

const ACTION_LABELS: Record<string, string> = { active: "Ready", degraded: "Unstable", disabled: "Broken", candidate: "Pending", deprecated: "Retired" };
export const actionLabel = (status: string) => ACTION_LABELS[status] ?? status;
export const actionTone = (status: string) => (status === "active" ? "good" : status === "disabled" ? "bad" : "neutral");

export function timeAgo(iso: string): string {
  const s = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
}
