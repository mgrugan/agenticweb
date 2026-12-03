import { providerFor, type Runtime } from "../runtime.js";
import { runDiscoveryJob, type DiscoveryOutcome } from "@iae/discovery-engine";
import type { BrowserSessionFactory } from "@iae/integrations";
import type { DiscoveryJobPayload } from "@iae/shared-types";

/** The worker settings discovery processing needs. */
export interface JobWorkerConfig {
  workerId: string;
  JOB_LEASE_MS: number;
  privateHostAllowlist: string[];
  GLOBAL_DAILY_BUDGET_USD: number;
  COMPUTE_COST_PER_CALL_USD: number;
}

export interface DiscoveryProcessorDeps {
  runtime: Runtime;
  config: JobWorkerConfig;
  browserFactory?: BrowserSessionFactory;
  log?: (msg: string, extra?: Record<string, unknown>) => void;
}

/**
 * Process one discovery job. Stateless: the job lease in Postgres guarantees a single active processor
 * even when the queue redelivers, and a crashed worker's lease expires so another worker can resume.
 */
export async function processDiscoveryJob(payload: DiscoveryJobPayload, deps: DiscoveryProcessorDeps): Promise<DiscoveryOutcome | { status: "skipped"; reason: string }> {
  const { runtime, config } = deps;
  const store = runtime.discoveryStore;
  const claimed = await store.claimJob(payload.jobId, config.workerId, config.JOB_LEASE_MS);
  if (!claimed) return { status: "skipped", reason: "job not claimable (finished, cancelled, or leased by another worker)" };
  const timer = setInterval(() => {
    void store.renewLease(payload.jobId, config.workerId, config.JOB_LEASE_MS).catch(() => undefined);
  }, Math.max(1000, Math.floor(config.JOB_LEASE_MS / 3)));
  try {
    const loaded = await store.loadJob(payload.jobId);
    if (!loaded) return { status: "skipped", reason: "job not found" };
    const cfg = loaded.job.config;
    const provider = providerFor(cfg.modelProvider, cfg.model);
    deps.log?.("discovery job started", { jobId: payload.jobId, provider: provider.id, model: provider.model });
    return await runDiscoveryJob(payload.jobId, {
      store,
      provider,
      privateHostAllowlist: config.privateHostAllowlist,
      credentialHeaders: (svc) => runtime.vault.headersForService(svc.orgId, svc.id),
      ...(deps.browserFactory ? { browserFactory: deps.browserFactory } : {}),
      globalDailyBudgetUsd: config.GLOBAL_DAILY_BUDGET_USD,
      computeCostPerCallUsd: config.COMPUTE_COST_PER_CALL_USD,
      workerId: config.workerId,
    });
  } finally {
    clearInterval(timer);
  }
}
