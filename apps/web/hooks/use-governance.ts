"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type CreateGrantInput } from "@/lib/api";
import { qk } from "@/lib/query-keys";

export function useApprovals(status: "pending" | "approved" | "rejected" | "" = "pending") {
  return useQuery({ queryKey: qk.approvals(status), queryFn: () => api.approvals.list(status), refetchInterval: 5000 });
}

export function useDecideApproval() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, decision }: { id: string; decision: "approve" | "reject" }) =>
      decision === "approve" ? api.approvals.approve(id) : api.approvals.reject(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["approvals"] });
      void qc.invalidateQueries({ queryKey: qk.actions.all });
      void qc.invalidateQueries({ queryKey: qk.workflows.all });
      void qc.invalidateQueries({ queryKey: qk.executions.all });
      void qc.invalidateQueries({ queryKey: qk.auditLogs });
    },
  });
}

export function usePermissions() {
  return useQuery({ queryKey: qk.permissions, queryFn: api.permissions.list });
}

export function useCreateGrant() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateGrantInput) => api.permissions.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.permissions });
      void qc.invalidateQueries({ queryKey: qk.auditLogs });
    },
  });
}

export function useDeleteGrant() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.permissions.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.permissions });
      void qc.invalidateQueries({ queryKey: qk.auditLogs });
    },
  });
}

export function useAgents() {
  return useQuery({ queryKey: qk.agents, queryFn: api.agents.list });
}

export function useCreateAgent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { name: string; description: string }) => api.agents.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.agents });
      void qc.invalidateQueries({ queryKey: qk.auditLogs });
    },
  });
}

export function useIssueKey() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ agentId, scopes }: { agentId: string; scopes: string[] }) => api.agents.issueKey(agentId, scopes),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.agents });
      void qc.invalidateQueries({ queryKey: qk.auditLogs });
    },
  });
}

export function useRevokeKey() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (keyId: string) => api.agents.revokeKey(keyId),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.agents });
      void qc.invalidateQueries({ queryKey: qk.auditLogs });
    },
  });
}

export function useAuditLogs() {
  return useQuery({ queryKey: qk.auditLogs, queryFn: api.auditLogs, refetchInterval: 10_000 });
}
