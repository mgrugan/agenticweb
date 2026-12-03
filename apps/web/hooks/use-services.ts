"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type CreateServiceInput } from "@/lib/api";
import { qk } from "@/lib/query-keys";

export function useServices() {
  return useQuery({ queryKey: qk.services, queryFn: api.services.list, staleTime: 30_000 });
}

export function useCreateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateServiceInput) => api.services.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.services });
      void qc.invalidateQueries({ queryKey: qk.actions.facets });
    },
  });
}

export function useSetServiceAuthorization() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, authorized, note }: { id: string; authorized: boolean; note: string | null }) =>
      api.services.setAuthorization(id, authorized, note),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.services });
      void qc.invalidateQueries({ queryKey: qk.auditLogs });
    },
  });
}
