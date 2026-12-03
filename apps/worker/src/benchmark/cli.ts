/** CLI: pnpm --filter @iae/worker benchmark [--tasks 30] [--provider deterministic|anthropic] [--org acme-labs] */
import { createDb } from "@iae/database";
import { loadWorkerConfig } from "../config.js";
import { runBenchmark } from "@iae/database";

const args = process.argv.slice(2);
const arg = (name: string, d: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1]! : d;
};
const config = loadWorkerConfig();
const { db, close } = createDb(config.DATABASE_URL);
try {
  const slug = arg("org", "acme-labs");
  const org = await db.query.organizations.findFirst({ where: (o, { eq }) => eq(o.slug, slug) });
  if (!org) throw new Error(`organization ${slug} not found — run pnpm db:seed`);
  const provider = arg("provider", "deterministic") as "deterministic" | "anthropic";
  const { id, run, skipped } = await runBenchmark({ db, orgId: org.id, tasks: Number(arg("tasks", "30")), provider, privateHostAllowlist: config.privateHostAllowlist });
  console.log(`benchmark ${id} (${run.provenance}, ${run.tasks} tasks)`);
  console.table(run.results.map((r) => ({ strategy: r.strategy, attempts: r.attempts, verified: r.verifiedSuccesses, "cost $": r.totalCostUsd, "$/success": r.costPerSuccessUsd, "avg ms": r.avgLatencyMs, "p95 ms": r.p95LatencyMs, "model calls": r.modelCalls, reuse: r.workflowReuseRate.toFixed(2) })));
  if (skipped.length) console.log(`skipped:\n  ${skipped.slice(0, 20).join("\n  ")}`);
} finally {
  await close();
}
