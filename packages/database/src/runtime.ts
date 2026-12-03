import { ExecutionService, type ExecutionConfig, type RepairScheduler, type ResolvedAction } from "@iae/execution-engine";
import { RestConnectorCache, StaticConnectorResolver, type BrowserSessionFactory, type Connector } from "@iae/integrations";
import { createModelProvider, type ModelProvider } from "@iae/model-provider";
import { deterministicSolvers } from "@iae/discovery-engine";
import type { Database } from "./client.js";
import { DrizzleDiscoveryStore } from "./stores/discovery-store.js";
import { DrizzleExecutionStore } from "./stores/execution-store.js";
import { CredentialVault } from "./vault.js";

export interface RuntimeOptions {
  db: Database;
  /** host:port entries allowed despite resolving to private addresses (local fixtures only). */
  privateHostAllowlist: string[];
  executionProvider?: "deterministic" | "anthropic" | "none";
  executionModel?: string;
  repair?: RepairScheduler;
  browserFactory?: BrowserSessionFactory;
  executionConfig?: Partial<ExecutionConfig>;
  source?: string;
}

export function providerFor(kind: "deterministic" | "anthropic", model?: string): ModelProvider {
  return createModelProvider({ provider: kind, ...(model ? { model } : {}), solvers: deterministicSolvers() });
}

export function parsePrivateAllowlist(raw: string | undefined): string[] {
  return (raw ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Wire stores, vault, connector cache and the execution service. Shared by the API and workers. */
export function createRuntime(opts: RuntimeOptions) {
  const vault = new CredentialVault(opts.db);
  const executionStore = new DrizzleExecutionStore(opts.db);
  const discoveryStore = new DrizzleDiscoveryStore(opts.db);
  const connectorCache = new RestConnectorCache({
    privateHostAllowlist: opts.privateHostAllowlist,
    credentialHeaders: (orgId, serviceId) => vault.headersForService(orgId, serviceId),
  });
  const provider = opts.executionProvider && opts.executionProvider !== "none" ? providerFor(opts.executionProvider, opts.executionModel) : undefined;
  const connectorsFor = async (orgId: string, action: ResolvedAction) => {
    const requiredOps = action.workflow ? [...JSON.stringify(action.workflow.definition.steps).matchAll(/"operation":"([A-Za-z0-9_]+)"/g)].map((m) => m[1]!) : [];
    const svc = { id: action.service.id, slug: action.service.slug, baseUrl: action.service.baseUrl, specUrl: null as string | null, allowedDomains: [] as string[] };
    const full = await opts.db.query.services.findFirst({ where: (s, { eq }) => eq(s.id, action.service.id) });
    if (!full) throw new Error("service not found");
    svc.specUrl = full.specUrl;
    svc.allowedDomains = full.allowedDomains;
    const connector: Connector = await connectorCache.get(orgId, svc, requiredOps);
    return new StaticConnectorResolver(new Map([[action.service.slug, connector]]));
  };
  const executionService = new ExecutionService({
    store: executionStore,
    connectorsFor,
    ...(provider ? { provider } : {}),
    ...(opts.repair ? { repair: opts.repair } : {}),
    ...(opts.browserFactory ? { browserFactory: opts.browserFactory } : {}),
    ...(opts.executionConfig ? { config: opts.executionConfig } : {}),
    ...(opts.source ? { source: opts.source } : {}),
  });
  return { vault, executionStore, discoveryStore, connectorCache, executionService, provider };
}

export type Runtime = ReturnType<typeof createRuntime>;
