import type { BenchmarkRunDTO, DataProvenance } from "@iae/shared-types";

export type BenchmarkResult = BenchmarkRunDTO["results"][number];
export type Strategy = BenchmarkResult["strategy"];

export const STRATEGY_ORDER: Strategy[] = ["raw_ai", "cached_workflow", "direct_api"];

export const STRATEGY_LABEL: Record<Strategy, string> = {
  raw_ai: "Raw AI agent",
  cached_workflow: "Cached workflow",
  direct_api: "Direct API",
};

export interface LatestStrategyResult extends BenchmarkResult {
  runId: string;
  runAt: string;
  provider: string;
  provenance: DataProvenance;
  tasks: number;
}

/** The most recent result for each strategy across all runs. */
export function latestPerStrategy(runs: BenchmarkRunDTO[]): LatestStrategyResult[] {
  const sorted = [...runs].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const out = new Map<Strategy, LatestStrategyResult>();
  for (const run of sorted) {
    for (const r of run.results) {
      if (!out.has(r.strategy)) {
        out.set(r.strategy, {
          ...r,
          runId: run.id,
          runAt: run.createdAt,
          provider: run.provider,
          provenance: run.provenance,
          tasks: run.tasks,
        });
      }
    }
  }
  return STRATEGY_ORDER.flatMap((s) => {
    const r = out.get(s);
    return r ? [r] : [];
  });
}

export function successRate(r: BenchmarkResult): number | null {
  return r.attempts > 0 ? r.verifiedSuccesses / r.attempts : null;
}
