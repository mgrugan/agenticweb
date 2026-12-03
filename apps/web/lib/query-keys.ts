import type { ActionSearchRequest } from "@iae/shared-types";
import type { ListActionsParams, ListExecutionsParams } from "./api";

/** Centralised TanStack Query keys so invalidation stays consistent. */
export const qk = {
  health: ["health"] as const,
  services: ["services"] as const,
  actions: {
    all: ["actions"] as const,
    list: (p: ListActionsParams) => ["actions", "list", p] as const,
    search: (p: Partial<ActionSearchRequest>) => ["actions", "search", p] as const,
    facets: ["actions", "facets"] as const,
    detail: (key: string) => ["actions", "detail", key] as const,
  },
  discovery: {
    all: ["discovery"] as const,
    list: ["discovery", "list"] as const,
    detail: (id: string) => ["discovery", "detail", id] as const,
  },
  executions: {
    all: ["executions"] as const,
    list: (p: ListExecutionsParams) => ["executions", "list", p] as const,
    detail: (id: string) => ["executions", "detail", id] as const,
    receipt: (id: string) => ["executions", "receipt", id] as const,
  },
  workflows: {
    all: ["workflows"] as const,
    detail: (id: string) => ["workflows", "detail", id] as const,
  },
  analytics: ["analytics"] as const,
  compute: ["compute"] as const,
  approvals: (status: string) => ["approvals", status] as const,
  permissions: ["permissions"] as const,
  agents: ["agents"] as const,
  auditLogs: ["audit-logs"] as const,
  integrations: ["integrations"] as const,
  benchmarks: ["benchmarks"] as const,
};
