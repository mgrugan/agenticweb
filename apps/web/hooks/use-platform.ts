"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type RunBenchmarkInput } from "@/lib/api";
import { qk } from "@/lib/query-keys";

export function useAnalytics() {
  return useQuery({ queryKey: qk.analytics, queryFn: api.analytics, refetchInterval: 30_000 });
}

/** Compute status polls every 3s. */
export function useComputeStatus() {
  return useQuery({ queryKey: qk.compute, queryFn: api.compute, refetchInterval: 3000 });
}

export function useHealth() {
  return useQuery({ queryKey: qk.health, queryFn: api.health, refetchInterval: 15_000, retry: false });
}

export function useIntegrations() {
  return useQuery({ queryKey: qk.integrations, queryFn: api.integrations, staleTime: 60_000 });
}

export function useBenchmarks() {
  return useQuery({ queryKey: qk.benchmarks, queryFn: api.benchmarks.list, refetchInterval: 10_000 });
}

export function useRunBenchmark() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: RunBenchmarkInput) => api.benchmarks.run(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: qk.benchmarks });
      void qc.invalidateQueries({ queryKey: qk.compute });
    },
  });
}

/** Simulate the demo-commerce API changing so the cached workflow breaks (v2) or is restored (v1). */
export function useDemoServiceChange() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (version: 1 | 2) => api.demo.serviceChange(version),
    onSuccess: () => {
      void qc.invalidateQueries();
    },
  });
}

export interface WebConfig {
  apiUrl: string;
  dashboardKeyConfigured: boolean;
  nodeEnv: string;
  version: string;
}

/** Server-side config exposed by the Next.js app (never includes secrets). */
export function useWebConfig() {
  return useQuery({
    queryKey: ["web-config"],
    queryFn: async (): Promise<WebConfig> => {
      const res = await fetch("/api/config", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as WebConfig;
    },
    staleTime: Infinity,
  });
}
