import { sql } from "drizzle-orm";
import type { Database } from "../client.js";
import { saveBenchmark } from "../queries/analytics.js";
import { createRuntime } from "../runtime.js";
import type { BenchmarkRunDTO, DataProvenance, ExecutionResultDTO, ExecutionStrategy } from "@iae/shared-types";

/**
 * Benchmark suite: the SAME tasks executed three ways through the real execution engine against the
 * sandbox services:
 *   raw_ai          — ai_exploration: the model plans the call each time (no reuse)
 *   cached_workflow — the compiled, verified workflow
 *   direct_api      — the single primary API operation with schema verification
 * Every number is measured from the resulting execution records. When the deterministic provider is used,
 * model cost is the reference-priced simulation and the run is labelled `deterministic`.
 */
export interface BenchmarkOptions {
  db: Database;
  orgId: string;
  tasks: number;
  provider: "deterministic" | "anthropic";
  model?: string;
  privateHostAllowlist: string[];
}

const STRATEGIES: Array<{ name: BenchmarkRunDTO["results"][number]["strategy"]; strategy: ExecutionStrategy }> = [
  { name: "raw_ai", strategy: "ai_exploration" },
  { name: "cached_workflow", strategy: "cached_workflow" },
  { name: "direct_api", strategy: "direct_api" },
];

interface Task {
  actionKey: string;
  serviceSlug: string;
  inputs: Record<string, unknown>;
}

/** Tasks = read-only active actions with inputs taken from their own verified sandbox validation runs. */
export async function benchmarkTasks(db: Database, orgId: string): Promise<Task[]> {
  const rows = (await db.execute(sql`
    select distinct on (a.id) a.key, s.slug, e.inputs
    from executions e join actions a on a.id = e.action_id join services s on s.id = a.service_id
    where e.org_id = ${orgId} and e.source = 'discovery' and e.status = 'VERIFIED_SUCCESS'
      and a.side_effect = 'read' and a.status in ('active','degraded')
    order by a.id, e.created_at desc`)) as unknown as Array<{ key: string; slug: string; inputs: Record<string, unknown> }>;
  return rows.map((r) => ({ actionKey: r.key, serviceSlug: r.slug, inputs: r.inputs ?? {} }));
}

function pct(values: number[], p: number): number {
  if (values.length === 0) return 0;
  const s = [...values].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)]!;
}

export async function runBenchmark(opts: BenchmarkOptions): Promise<{ id: string | null; run: Omit<BenchmarkRunDTO, "id" | "createdAt">; skipped: string[] }> {
  const { db, orgId } = opts;
  const runtime = createRuntime({
    db,
    privateHostAllowlist: opts.privateHostAllowlist,
    executionProvider: opts.provider,
    ...(opts.model ? { executionModel: opts.model } : {}),
    source: "benchmark",
    // Isolate the benchmark from routing heuristics: no retries beyond the engine's bounded policy, no repair queueing.
  });
  const candidates = await benchmarkTasks(db, orgId);
  // Only tasks where all three strategies are eligible, so every strategy runs the identical task set.
  const all: Task[] = [];
  const skipped = new Set<string>();
  for (const t of candidates) {
    const resolved = await runtime.executionStore.resolveAction(orgId, t.actionKey, t.serviceSlug);
    if (!resolved) continue;
    const est = runtime.executionService.estimateStrategies(resolved, "sandbox");
    const missing = STRATEGIES.filter((s) => !est.find((e) => e.strategy === s.strategy)?.permitted).map((s) => s.name);
    if (missing.length) skipped.add(`${t.actionKey}: not eligible for ${missing.join(", ")}`);
    else all.push(t);
  }
  if (all.length === 0) throw new Error("no benchmarkable actions: run a discovery job first (needs verified single-call read-only actions)");
  const agent = await db.query.agents.findFirst({ where: (a, { and, eq }) => and(eq(a.orgId, orgId), eq(a.name, "benchmark-runner")) });
  const principal = { orgId, agentId: agent?.id ?? null, actor: "system:benchmark", scopes: ["actions:execute"] };
  const tasks = Array.from({ length: opts.tasks }, (_, i) => all[i % all.length]!);
  const results: BenchmarkRunDTO["results"] = [];
  const provenance: DataProvenance = opts.provider === "anthropic" ? "live" : "deterministic";

  for (const s of STRATEGIES) {
    const latencies: number[] = [];
    let attempts = 0;
    let successes = 0;
    let cost = 0;
    let modelCalls = 0;
    let reused = 0;
    let recovered = 0;
    for (const t of tasks) {
      let res: ExecutionResultDTO;
      try {
        res = await runtime.executionService.execute(principal, {
          action: t.actionKey,
          service: t.serviceSlug,
          inputs: t.inputs,
          constraints: { environment: "sandbox", strategy: s.strategy },
        });
      } catch (e) {
        skipped.add(`${s.name}:${t.actionKey}: ${(e as Error).message}`);
        continue;
      }
      if (res.execution.strategy !== s.strategy) {
        skipped.add(`${s.name}:${t.actionKey}: strategy not applicable (${res.execution.error ?? res.execution.strategy})`);
        continue;
      }
      attempts++;
      const ok = res.execution.status === "VERIFIED_SUCCESS";
      if (ok) successes++;
      cost += res.execution.costUsd;
      latencies.push(res.execution.durationMs ?? 0);
      modelCalls += res.receipt?.modelCalls ?? 0;
      if (res.execution.workflowVersion !== null && s.strategy !== "ai_exploration") reused++;
      if (ok && (res.receipt?.attempts ?? 1) > 1) recovered++;
    }
    results.push({
      strategy: s.name,
      attempts,
      verifiedSuccesses: successes,
      totalCostUsd: Number(cost.toFixed(6)),
      costPerSuccessUsd: successes > 0 ? Number((cost / successes).toFixed(6)) : null,
      avgLatencyMs: latencies.length ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length) : 0,
      p95LatencyMs: pct(latencies, 95),
      modelCalls,
      workflowReuseRate: attempts ? reused / attempts : 0,
      recoveredFailures: recovered,
    });
  }
  const run = { provider: opts.provider, provenance, tasks: tasks.length, results };
  const id = await saveBenchmark(db, orgId, run);
  return { id, run, skipped: [...skipped] };
}
