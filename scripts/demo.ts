/**
 * End-to-end MVP demo, driven entirely through the public developer API (TypeScript SDK).
 *
 *   1. discover actions on the five deterministic test services
 *   2. validate candidate workflows in sandbox mode (on the workers)
 *   3. publish verified actions to the registry
 *   4. search for an action
 *   5. execute it through the universal execution API
 *   6. verify the result and fetch the tamper-evident receipt
 *   7. simulate a service change (demo-commerce v1 -> v2)
 *   8. detect the structural failures; the workflow is disabled
 *   9. repair discovery generates and validates a new workflow version, which waits for approval
 *  10. approve it and execute successfully on the new version (history preserved)
 *
 * Requires: API (ENABLE_DEMO_ENDPOINTS=true), at least one worker, test services, Postgres, Redis.
 * Usage: pnpm demo [--api http://localhost:4000] [--benchmark]
 * All model usage here is the deterministic development provider and is labelled as such.
 */
import { IAEApiError, IAEClient } from "@iae/sdk";

const args = process.argv.slice(2);
const flag = (n: string) => args.includes(`--${n}`);
const opt = (n: string, d: string) => (args.indexOf(`--${n}`) >= 0 ? args[args.indexOf(`--${n}`) + 1]! : d);
const api = opt("api", process.env.IAE_API_URL ?? "http://localhost:4000");
const admin = new IAEClient({ baseUrl: api, apiKey: process.env.IAE_DASHBOARD_API_KEY ?? "iae_00000000_devAdminKeyForLocalDevelopmentOnly" });
const agent = new IAEClient({ baseUrl: api, apiKey: process.env.IAE_AGENT_API_KEY ?? "iae_00000001_devAgentKeyForLocalDevelopmentOnly" });

const step = (n: number | string, msg: string) => console.log(`\n\x1b[35m[${n}]\x1b[0m \x1b[1m${msg}\x1b[0m`);
const info = (msg: string) => console.log(`    ${msg}`);
const usd = (n: number | null | undefined) => (n === null || n === undefined ? "-" : `$${n.toFixed(6)}`);

async function main() {
  const h = await admin.health();
  if (!h.ok) throw new Error(`API not healthy: ${JSON.stringify(h)}`);
  await admin.simulateServiceChange(1).catch((e: unknown) => {
    throw new Error(`demo endpoints unavailable (${(e as Error).message}); start the API with ENABLE_DEMO_ENDPOINTS=true`);
  });

  step(1, "Discover actions on the five test services (deterministic provider, sandbox mode)");
  const services = (await admin.listServices()).items.filter((s) => s.slug.startsWith("demo-"));
  const jobs = await Promise.all(services.map((s) => admin.createDiscoveryJob({ serviceId: s.slug, maxComputeBudgetUsd: 1, mode: "sandbox", modelProvider: "deterministic" })));
  for (const j of jobs) info(`queued ${j.id} for ${j.serviceSlug}`);

  step(2, "Workers validate candidate workflows in the sandbox");
  const done = await Promise.all(jobs.map((j) => admin.waitForDiscoveryJob(j.id)));
  for (const j of done) {
    info(`${j.serviceSlug.padEnd(20)} ${j.status.padEnd(10)} verified=${j.candidatesVerified} rejected=${j.candidatesRejected} published=${j.actionsPublished} cost=${usd(j.costUsd)} (${j.provenance})`);
  }

  step(3, "Verified actions are in the registry");
  const all = await agent.listActions({ limit: 200 });
  info(`${all.total} actions: ${all.items.map((a) => a.key).join(", ")}`);

  step(4, 'Agent searches for "track order shipment"');
  const found = await agent.searchActions({ query: "track order shipment", limit: 3 });
  for (const a of found.items) info(`${a.key}  v${a.currentVersion}  sandbox wilson lower=${a.sandbox.wilsonLower?.toFixed(3) ?? "-"}`);
  const action = found.items[0];
  if (!action) throw new Error("search returned no actions");

  step(5, `Execute ${action.key} through the universal execution API`);
  const r1 = await agent.execute({ action: action.key, inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox" }, idempotencyKey: `demo-${Date.now()}` });
  info(`status=${r1.execution.status} strategy=${r1.execution.strategy} v${r1.execution.workflowVersion} cost=${usd(r1.execution.costUsd)} ${r1.execution.durationMs}ms`);
  info(`output: ${JSON.stringify(r1.output).slice(0, 140)}...`);

  step(6, "Verify evidence and the receipt hash");
  const receipt = await agent.getReceipt(r1.execution.id);
  info(`evidence: ${receipt.evidence.map((e) => `${e.type}=${e.confirmed}`).join(", ")}`);
  info(`receipt ${receipt.receiptHash.slice(0, 16)}... hashValid=${receipt.hashValid}`);

  step(7, "Simulate a service change: demo-commerce moves shipment tracking to /v2/shipments");
  await admin.simulateServiceChange(2);

  step(8, "Executions now fail structurally; after 3 consecutive structural failures the workflow is disabled");
  for (let i = 1; i <= 3; i++) {
    const r = await agent.execute({ action: action.key, inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox", strategy: "cached_workflow" } });
    info(`attempt ${i}: ${r.execution.status} (${r.execution.failureClass}) ${r.execution.error ?? ""}`);
  }
  info(`action status: ${(await agent.getAction(action.key)).status}`);

  step(9, "Self-repair: a repair discovery job was queued automatically; the new version needs human approval");
  const repair = (await admin.listDiscoveryJobs()).items.find((j) => j.config.reason === "repair" && j.config.repairOfActionId === action.id);
  if (!repair) throw new Error("no repair job was queued");
  const repaired = await admin.waitForDiscoveryJob(repair.id);
  info(`repair job ${repaired.id}: ${repaired.status}`);
  const approval = (await admin.listApprovals("pending")).items.find((a) => a.subject === "workflow_publish" && a.actionKey === action.key);
  if (!approval) throw new Error("repaired workflow did not reach the approval queue");
  info(`pending approval ${approval.id}: ${approval.reason}`);

  step(10, "Approve the repaired version and execute again");
  await admin.decideApproval(approval.id, "approve");
  const r2 = await agent.execute({ action: action.key, inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox" } });
  info(`status=${r2.execution.status} on workflow v${r2.execution.workflowVersion}`);
  const detail = await agent.getAction(action.key);
  info(`version history: ${detail.workflows.map((w) => `v${w.version}:${w.status}`).join(", ")}`);

  if (flag("benchmark")) {
    step("B", "Benchmark: raw AI-assisted vs cached workflow vs direct API (same tasks)");
    const before = (await admin.listBenchmarks()).items[0]?.id;
    const { jobId } = await admin.runBenchmark({ tasks: 20 });
    info(`queued benchmark job ${jobId}; waiting...`);
    for (let i = 0; i < 120; i++) {
      const latest = (await admin.listBenchmarks()).items[0];
      if (latest && latest.id !== before) {
        console.table(
          latest.results.map((r) => ({ strategy: r.strategy, attempts: r.attempts, verified: r.verifiedSuccesses, "cost/success": r.costPerSuccessUsd, "avg ms": r.avgLatencyMs, "model calls": r.modelCalls })),
        );
        info(`provenance: ${latest.provenance} (deterministic = simulated reference pricing, not live model spend)`);
        break;
      }
      await new Promise((res) => setTimeout(res, 1000));
    }
  }

  const a = await admin.analytics();
  step("done", "Summary");
  info(`verified actions ${a.totals.verifiedActions}, executions ${a.totals.totalExecutions}, success rate ${a.totals.verifiedSuccessRate?.toFixed(3) ?? "-"}`);
  info(a.provenanceNote);
  info("Note: demo-commerce is left on v2 (matching the repaired workflow). Reset with POST /v1/demo/service-change {version:1}.");
}

main().catch((e: unknown) => {
  console.error(e instanceof IAEApiError ? `API error ${e.status} ${e.code}: ${e.message}` : e);
  process.exit(1);
});
