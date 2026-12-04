import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { apiKeyFromSecret, legacyApiKeyFromSecret, resolveTestServicesUrl } from "./deploy-env.js";
import { sha256 } from "@iae/policy-engine";
import { createDb, type Database } from "./client.js";
import { createApiKey } from "./queries/admin.js";
import { syncSkills } from "./skills.js";
import { publishPendingSkills } from "./jobs/publish-skills.js";
import { actions, agents, apiKeys, organizations, permissions, services, users, workflowVersions, executions } from "./schema.js";
import { CredentialVault } from "./vault.js";

export const DEV_ADMIN_KEY = "iae_00000000_devAdminKeyForLocalDevelopmentOnly";
export const DEV_AGENT_KEY = "iae_00000001_devAgentKeyForLocalDevelopmentOnly";

const FIXTURES = [
  { slug: "demo-commerce", path: "commerce", name: "Demo Commerce", category: "commerce", approvedSelectors: [] as string[] },
  { slug: "demo-calendar", path: "calendar", name: "Demo Calendar", category: "calendar", approvedSelectors: [] },
  { slug: "demo-documents", path: "documents", name: "Demo Documents", category: "documents", approvedSelectors: [] },
  { slug: "demo-travel", path: "travel", name: "Demo Travel", category: "travel", approvedSelectors: ["#search-btn"] },
  { slug: "demo-subscriptions", path: "subscriptions", name: "Demo Subscriptions", category: "subscriptions", approvedSelectors: [] },
];

export interface SeedResult {
  orgId: string;
  adminKey: string;
  agentKey: string;
  agentId: string;
  serviceIds: Record<string, string>;
}

/** Idempotent seed: org, users, agents, API keys, the five sandbox services, credentials and grants. No metrics. */
export async function seed(db: Database, opts: { testServicesUrl?: string; sandboxKey?: string; adminKey?: string; agentKey?: string } = {}): Promise<SeedResult> {
  const base = (opts.testServicesUrl ?? resolveTestServicesUrl()).replace(/\/$/, "");
  const host = new URL(base).hostname;
  const [org] = await db
    .insert(organizations)
    .values({ slug: "acme-labs", name: "Acme Labs", settings: { globalDailyBudgetUsd: Number(process.env.GLOBAL_DAILY_BUDGET_USD ?? 25) } })
    .onConflictDoUpdate({ target: organizations.slug, set: { name: "Acme Labs" } })
    .returning();
  const orgId = org!.id;
  const [user] = await db.insert(users).values({ orgId, email: "admin@example.test", name: "Platform Admin", role: "owner" }).onConflictDoUpdate({ target: [users.orgId, users.email], set: { role: "owner" } }).returning();
  const [agent] = await db.insert(agents).values({ orgId, name: "demo-agent", description: "Example autonomous agent used by the demo and SDK examples" }).onConflictDoUpdate({ target: [agents.orgId, agents.name], set: { description: sql`excluded.description` } }).returning();
  await db.insert(agents).values({ orgId, name: "benchmark-runner", description: "Runs the performance benchmark suite" }).onConflictDoNothing();
  const secret = process.env.DEMO_KEY_SECRET;
  const adminKey = opts.adminKey ?? process.env.SEED_ADMIN_API_KEY ?? (secret ? apiKeyFromSecret("00000000", secret) : DEV_ADMIN_KEY);
  const agentKey = opts.agentKey ?? process.env.SEED_AGENT_API_KEY ?? (secret ? apiKeyFromSecret("00000001", secret) : DEV_AGENT_KEY);
  await createApiKey(db, { orgId, userId: user!.id, name: "dashboard (admin)", scopes: ["admin"], rawKey: adminKey });
  await createApiKey(db, { orgId, agentId: agent!.id, name: "demo-agent", scopes: ["actions:read", "actions:execute", "discovery:read", "analytics:read"], rawKey: agentKey });
  if (secret) {
    // A real deployment: the development keys published in this repository and keys in the old (pre-HMAC)
    // derived format must never authenticate.
    const dead = [DEV_ADMIN_KEY, DEV_AGENT_KEY, legacyApiKeyFromSecret("00000000", secret), legacyApiKeyFromSecret("00000001", secret)].filter((k): k is string => Boolean(k) && k !== adminKey && k !== agentKey);
    await db.update(apiKeys).set({ revokedAt: new Date() }).where(and(inArray(apiKeys.keyHash, dead.map(sha256)), isNull(apiKeys.revokedAt)));
  }

  const vault = new CredentialVault(db);
  const serviceIds: Record<string, string> = {};
  for (const f of FIXTURES) {
    const [svc] = await db
      .insert(services)
      .values({
        orgId,
        slug: f.slug,
        name: f.name,
        category: f.category,
        baseUrl: `${base}/${f.path}`,
        specUrl: `${base}/${f.path}/openapi.json`,
        targetType: "openapi",
        authorized: true,
        authorizationNote: "Deterministic local sandbox fixture operated by this deployment.",
        allowedDomains: [host],
        sandbox: true,
        approvedSelectors: f.approvedSelectors,
        rateLimitPerMinute: 600,
        provenance: "live",
      })
      .onConflictDoUpdate({ target: [services.orgId, services.slug], set: { baseUrl: `${base}/${f.path}`, specUrl: `${base}/${f.path}/openapi.json`, allowedDomains: [host], approvedSelectors: f.approvedSelectors } })
      .returning();
    serviceIds[f.slug] = svc!.id;
    await vault.put(orgId, `${f.slug}-sandbox-key`, opts.sandboxKey ?? process.env.SANDBOX_API_KEY ?? "sandbox-test-key", { serviceId: svc!.id, kind: "header:x-sandbox-key" });
  }

  const existing = await db.select().from(permissions).where(eq(permissions.orgId, orgId));
  if (existing.length === 0) {
    await db.insert(permissions).values([
      { orgId, agentId: null, actionPattern: "**", effect: "allow", environment: "sandbox" },
      { orgId, agentId: agent!.id, actionPattern: "**", effect: "allow", environment: "production" },
      { orgId, agentId: null, actionPattern: "*.*.cancel", effect: "require_approval", environment: "any" },
      { orgId, agentId: null, actionPattern: "travel.flights.book", effect: "require_approval", environment: "any" },
    ]);
  }
  // Real sites learned by the site agent (skills/ in the repository).
  if (process.env.SKIP_SKILLS !== "true") await syncSkills(db, orgId);
  return { orgId, adminKey, agentKey, agentId: agent!.id, serviceIds };
}

/**
 * Optional: generate clearly-labelled demonstration history (provenance = 'seeded_demo') for
 * already-published actions, so charts have shape before real traffic exists. Never used for
 * production metrics; the dashboard shows the provenance breakdown.
 */
export async function seedDemoHistory(db: Database, orgId: string, days = 14): Promise<number> {
  const rows = await db.select({ a: actions, w: workflowVersions }).from(actions).innerJoin(workflowVersions, eq(workflowVersions.id, actions.currentWorkflowId)).where(and(eq(actions.orgId, orgId), eq(actions.status, "active")));
  let count = 0;
  let x = 12345;
  const rnd = () => ((x = (x * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  for (const { a, w } of rows) {
    const values = [];
    for (let d = days; d >= 1; d--) {
      const perDay = 3 + Math.floor(rnd() * 12);
      for (let i = 0; i < perDay; i++) {
        const ok = rnd() < 0.93;
        const created = new Date(Date.now() - d * 864e5 + Math.floor(rnd() * 864e5));
        values.push({ orgId, actionId: a.id, workflowVersionId: w.id, workflowVersion: w.version, status: ok ? "VERIFIED_SUCCESS" : "FAILED", strategy: "cached_workflow", environment: "production", costUsd: 0.0002 + rnd() * 0.0004, estimatedCostUsd: 0.0004, durationMs: 40 + Math.floor(rnd() * 300), attempts: 1, failureClass: ok ? null : "transient", source: "seed", provenance: "seeded_demo", createdAt: created, finishedAt: created });
      }
    }
    if (values.length) {
      await db.insert(executions).values(values);
      count += values.length;
    }
  }
  return count;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const handle = createDb();
  seed(handle.db)
    .then(async (r) => {
      console.log(`seeded org ${r.orgId}`);
      if (process.env.DEMO_KEY_SECRET || process.env.SEED_ADMIN_API_KEY) {
        console.log("  API keys derived from deployment secrets (not printed)");
      } else {
        console.log(`  admin API key (dashboard): ${r.adminKey}`);
        console.log(`  agent API key (demo-agent): ${r.agentKey}`);
      }
      if (process.argv.includes("--demo-history")) console.log(`  seeded_demo executions: ${await seedDemoHistory(handle.db, r.orgId)}`);
      if (process.env.SKIP_SKILLS !== "true" && process.env.PUBLISH_SKILLS_ON_DEPLOY !== "false") {
        const p = await publishPendingSkills(handle.db, r.orgId, { log: (m) => console.log(m) });
        console.log(`skills published now: ${p.published}, failed: ${p.failed}, left for the worker: ${p.left}`);
      }
    })
    .catch((e) => {
      console.error(e);
      process.exitCode = 1;
    })
    .finally(() => handle.close());
}
