"use client";

import type { ExecutionRequestInput } from "@iae/shared-types";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type ListExecutionsParams } from "@/lib/api";
import { qk } from "@/lib/query-keys";
import { LIVE_STATUSES } from "@/lib/status";

export function useExecutions(params: ListExecutionsParams = {}) {
  return useQuery({
    queryKey: qk.executions.list(params),
    queryFn: () => api.executions.list(params),
    placeholderData: keepPreviousData,
    refetchInterval: (q) => (q.state.data?.items.some((e) => LIVE_STATUSES.has(e.status)) ? 2000 : 15_000),
  });
}

export function useExecution(id: string | null) {
  return useQuery({
    queryKey: qk.executions.detail(id ?? ""),
    queryFn: () => api.executions.get(id ?? ""),
    enabled: Boolean(id),
    refetchInterval: (q) => (q.state.data && LIVE_STATUSES.has(q.state.data.execution.status) ? 1000 : false),
  });
}

export function useExecutionReceipt(id: string | null, enabled = true) {
  return useQuery({
    queryKey: qk.executions.receipt(id ?? ""),
    queryFn: () => api.executions.receipt(id ?? ""),
    enabled: Boolean(id) && enabled,
    retry: false,
  });
}

export function useExecute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: ExecutionRequestInput) => api.executions.create(req),
    onSuccess: (res) => {
      qc.setQueryData(qk.executions.detail(res.execution.id), res);
      void qc.invalidateQueries({ queryKey: qk.executions.all });
      void qc.invalidateQueries({ queryKey: qk.actions.all });
      void qc.invalidateQueries({ queryKey: qk.analytics });
    },
  });
}
