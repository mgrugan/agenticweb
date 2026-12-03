"use client";

import type { DiscoveryJobRequestInput } from "@iae/shared-types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { qk } from "@/lib/query-keys";
import { isJobActive } from "@/lib/status";

/** Discovery job list; polls every 2s while any job is queued or running. */
export function useDiscoveryJobs() {
  return useQuery({
    queryKey: qk.discovery.list,
    queryFn: api.discovery.list,
    refetchInterval: (q) => (q.state.data?.items.some((j) => isJobActive(j.status)) ? 2000 : 15_000),
  });
}

/** Single job; polls every 1s while queued/running. */
export function useDiscoveryJob(id: string) {
  return useQuery({
    queryKey: qk.discovery.detail(id),
    queryFn: () => api.discovery.get(id),
    enabled: Boolean(id),
    refetchInterval: (q) => (isJobActive(q.state.data?.status) || !q.state.data ? 1000 : false),
  });
}

export function useCreateDiscoveryJob() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: DiscoveryJobRequestInput) => api.discovery.create(req),
    onSuccess: (job) => {
      qc.setQueryData(qk.discovery.detail(job.id), job);
      void qc.invalidateQueries({ queryKey: qk.discovery.list });
      void qc.invalidateQueries({ queryKey: qk.compute });
    },
  });
}

export function useCancelDiscoveryJob() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.discovery.cancel(id),
    onSuccess: (job) => {
      qc.setQueryData(qk.discovery.detail(job.id), job);
      void qc.invalidateQueries({ queryKey: qk.discovery.list });
    },
  });
}

/** Publish a discovery candidate held in awaiting_approval after human review. */
export function usePublishCandidate(jobId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (candidateId: string) => api.discovery.publishCandidate(candidateId),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.discovery.detail(jobId) });
      void qc.invalidateQueries({ queryKey: qk.actions.all });
      void qc.invalidateQueries({ queryKey: ["approvals"] });
    },
  });
}
