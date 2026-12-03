"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { qk } from "@/lib/query-keys";

export function useWorkflow(id: string | null) {
  return useQuery({
    queryKey: qk.workflows.detail(id ?? ""),
    queryFn: () => api.workflows.get(id ?? ""),
    enabled: Boolean(id),
  });
}

export function useValidateWorkflow() {
  return useMutation({
    mutationFn: ({ id, definition }: { id: string; definition?: unknown }) => api.workflows.validate(id, definition),
  });
}

/** Activate an immutable version (also used for rollback). */
export function useActivateWorkflow() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.workflows.activate(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.workflows.all });
      void qc.invalidateQueries({ queryKey: qk.actions.all });
    },
  });
}
