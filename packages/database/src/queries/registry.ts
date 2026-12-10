import { and, asc, desc, eq, inArray, or, sql, type SQL } from "drizzle-orm";
import type {
  ActionDetailDTO,
  ActionDTO,
  ActionSearchRequest,
  DataProvenance,
  EvidenceType,
  ExecutionStrategy,
  Paginated,
  ReliabilityDTO,
  SchemaLite,
  ServiceDTO,
  SideEffect,
  WorkflowVersionDTO,
} from "@iae/shared-types";
import type { Database } from "../client.js";
import { actions, services, workflowVersions } from "../schema.js";
import { EMPTY_RELIABILITY, iso, NON_WORKFLOW_FAILURES, reliability } from "../stats.js";
import { listExecutions } from "./executions.js";

type Row = Record<string, unknown>;
const num = (v: unknown): number => (v === null || v === undefined ? 0 : Number(v));

export interface ActionAggregates {
  production: ReliabilityDTO;
  sandbox: ReliabilityDTO;
  executionCount: number;
  avgLatencyMs: number | null;
  avgCostUsd: number | null;
}

const excluded = sql.raw(NON_WORKFLOW_FAILURES.map((f) => `'${f}'`).join(","));

/** Reliability is computed from stored execution records only, split by environment. */
export async function actionAggregates(db: Database, orgId: string, by: "action_id" | "workflow_version_id", ids?: string[]): Promise<Map<string, ActionAggregates>> {
  const col = sql.raw(by);
  const filter = ids && ids.length ? sql`and ${col} in (${sql.join(ids.map((i) => sql`${i}::uuid`), sql`, `)})` : sql``;
  const rows = (await db.execute(sql`
    select ${col} as id, environment,
      count(*) filter (where status = 'VERIFIED_SUCCESS') as s,
      count(*) filter (where status = 'FAILED' and coalesce(failure_class, '') not in (${excluded})) as f,
      count(*) filter (where status = 'UNKNOWN') as u,
      count(*) filter (where status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')) as n,
      avg(duration_ms) filter (where status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')) as lat,
      avg(cost_usd) filter (where status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')) as cost
    from executions
    where org_id = ${orgId} and ${col} is not null ${filter}
    group by ${col}, environment`)) as unknown as Row[];
  const out = new Map<string, ActionAggregates & { _lat: number; _cost: number; _n: number }>();
  for (const r of rows) {
    const id = String(r.id);
    const agg = out.get(id) ?? { production: EMPTY_RELIABILITY, sandbox: EMPTY_RELIABILITY, executionCount: 0, avgLatencyMs: null, avgCostUsd: null, _lat: 0, _cost: 0, _n: 0 };
    const rel = reliability(num(r.s), num(r.f), num(r.u));
    if (r.environment === "production") agg.production = rel;
    else agg.sandbox = rel;
    const n = num(r.n);
    agg.executionCount += n;
    agg._lat += num(r.lat) * n;
    agg._cost += num(r.cost) * n;
    agg._n += n;
    agg.avgLatencyMs = agg._n ? agg._lat / agg._n : null;
    agg.avgCostUsd = agg._n ? agg._cost / agg._n : null;
    out.set(id, agg);
  }
  return out as unknown as Map<string, ActionAggregates>;
}

export function toActionDTO(a: typeof actions.$inferSelect, svc: { slug: string }, wf: { version: number } | null, agg: ActionAggregates | undefined): ActionDTO {
  return {
    id: a.id,
    key: a.key,
    serviceId: a.serviceId,
    serviceSlug: svc.slug,
    name: a.name,
    category: a.category,
    description: a.description,
    inputSchema: a.inputSchema as SchemaLite,
    outputSchema: (a.outputSchema as SchemaLite | null) ?? null,
    requiredPermissions: a.requiredPermissions,
    executionMethod: a.executionMethod as ExecutionStrategy,
    sideEffect: a.sideEffect as SideEffect,
    status: a.status as ActionDTO["status"],
    currentVersion: wf?.version ?? null,
    currentWorkflowId: a.currentWorkflowId,
    verificationMethod: a.verificationMethod as EvidenceType,
    lastValidatedAt: iso(a.lastValidatedAt),
    executionCount: agg?.executionCount ?? 0,
    avgLatencyMs: agg?.avgLatencyMs ?? null,
    avgCostUsd: agg?.avgCostUsd ?? null,
    production: agg?.production ?? EMPTY_RELIABILITY,
    sandbox: agg?.sandbox ?? EMPTY_RELIABILITY,
    confidence: a.confidence,
    provenance: a.provenance as DataProvenance,
    createdAt: a.createdAt.toISOString(),
  };
}

/** How many real websites have at least one usable action, and how many usable actions there are in all. */
export async function registryCounts(db: Database, orgId: string): Promise<{ sites: number; actions: number }> {
  // No join: the demo sites are a handful of ids, and the count then only reads the actions table.
  const [row] = await db
    .select({ sites: sql<number>`count(distinct ${actions.serviceId})`, actions: sql<number>`count(*)` })
    .from(actions)
    .where(
      and(
        eq(actions.orgId, orgId),
        eq(actions.status, "active"),
        sql`${actions.serviceId} not in (select id from services where org_id = ${orgId} and slug like 'demo-%')`,
      ),
    );
  return { sites: Number(row?.sites ?? 0), actions: Number(row?.actions ?? 0) };
}

/**
 * Usable actions in compact form (no reliability figures), for the public list of websites. Hand-picked sites
 * come first, then bulk-added tool sites, then bulk-added organisation sites, up to `limit`. Nothing is sorted
 * (the website orders sites by name itself), so each part stops as soon as it has enough rows.
 */
export async function registrySites(db: Database, orgId: string, limit = 30_000): Promise<Array<{ key: string; name: string; description: string; category: string; serviceSlug: string; sideEffect: string; needsInput: boolean }>> {
  // Three groups, most carefully chosen first, so a full listing never pushes the hand-picked sites out.
  const groups = [sql`${services.slug} not like 'org-%' and ${services.slug} not like 'mcp-%'`, sql`${services.slug} like 'mcp-%'`, sql`${services.slug} like 'org-%'`];
  const part = (group: number, n: number) =>
    db
      .select({
        key: actions.key,
        name: actions.name,
        description: actions.description,
        category: actions.category,
        serviceSlug: services.slug,
        sideEffect: actions.sideEffect,
        needsInput: sql<boolean>`case when jsonb_typeof(${actions.inputSchema}->'required') = 'array' then jsonb_array_length(${actions.inputSchema}->'required') > 0 else false end`,
      })
      .from(actions)
      .innerJoin(services, eq(services.id, actions.serviceId))
      .where(and(eq(actions.orgId, orgId), eq(actions.status, "active"), groups[group]!))
      .limit(n);
  const out: Awaited<ReturnType<typeof part>> = [];
  for (let g = 0; g < groups.length && out.length < limit; g++) out.push(...(await part(g, limit - out.length)));
  return out;
}

/** Services in slug order. The library can hold a very large number of sites, so one call returns at most `limit`. */
export async function listServices(db: Database, orgId: string, limit = 5_000): Promise<ServiceDTO[]> {
  const rows = await db
    .select({ s: services, actionCount: sql<number>`(select count(*) from actions a where a.service_id = ${services.id})` })
    .from(services)
    .where(eq(services.orgId, orgId))
    .orderBy(asc(services.slug))
    .limit(limit);
  return rows.map(({ s, actionCount }) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
    category: s.category,
    baseUrl: s.baseUrl,
    specUrl: s.specUrl,
    targetType: s.targetType,
    authorized: s.authorized,
    authorizationNote: s.authorizationNote,
    allowedDomains: s.allowedDomains,
    sandbox: s.sandbox,
    actionCount: Number(actionCount),
    provenance: s.provenance as DataProvenance,
    createdAt: s.createdAt.toISOString(),
  }));
}

const pickedIds = new Map<string, { at: number; ids: string[] }>();
/** Ids of the hand-checked sites (everything that was not bulk-added), remembered for ten minutes. */
async function pickedServiceIds(db: Database, orgId: string): Promise<string[]> {
  const hit = pickedIds.get(orgId);
  if (hit && Date.now() - hit.at < 600_000) return hit.ids;
  const rows = await db
    .select({ id: services.id })
    .from(services)
    .where(and(eq(services.orgId, orgId), sql`${services.slug} not like 'org-%' and ${services.slug} not like 'mcp-%'`))
    .limit(20_000);
  const ids = rows.map((r) => r.id);
  pickedIds.set(orgId, { at: Date.now(), ids });
  return ids;
}

/** Search ranks at most this many matches; a very common word can match most of a large library. */
const SEARCH_CANDIDATES = 600;

/**
 * Keyword search over usable actions. Every lookup goes through the full-text index and a bounded set of
 * candidates, so the cost stays flat however large the library grows (substring scans did not).
 * Tries, in order: all words (or the exact key), all words as prefixes, then any word.
 */
export async function searchActions(db: Database, orgId: string, req: ActionSearchRequest): Promise<Paginated<ActionDTO>> {
  const conds: SQL[] = [eq(actions.orgId, orgId)];
  if (req.service) {
    const [svc] = await db
      .select({ id: services.id })
      .from(services)
      .where(and(eq(services.orgId, orgId), or(eq(services.slug, req.service), sql`${services.id}::text = ${req.service}`)))
      .limit(1);
    if (!svc) return { items: [], total: 0, limit: req.limit, offset: req.offset };
    conds.push(eq(actions.serviceId, svc.id));
  }
  if (req.category) conds.push(eq(actions.category, req.category));
  if (req.status) conds.push(eq(actions.status, req.status));

  const q = req.query.trim();
  const vector = sql`to_tsvector('english', ${actions.searchText})`;
  const words = (q.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).slice(0, 8);
  const tries: SQL[] = q
    ? [
        sql`websearch_to_tsquery('english', ${q})`,
        ...(words.length ? [sql`to_tsquery('english', ${words.map((w) => `${w}:*`).join(" & ")})`] : []),
        ...(words.length > 1 ? [sql`to_tsquery('english', ${words.join(" | ")})`] : []),
      ]
    : [];

  if (req.match === "any" && words.length) {
    // One query: candidates from hand-checked sites first, topped up from everything else, ranked together.
    const tsq = sql`to_tsquery('english', ${words.join(" | ")})`;
    const hit = and(...conds, sql`${vector} @@ ${tsq}`);
    const bulk = sql`(${services.slug} like 'org-%' or ${services.slug} like 'mcp-%')`;
    // Hand-checked sites are few, so their ids are looked up first (and remembered) and matched through the
    // service index; filtering by a join instead would read every matching action.
    const own = await pickedServiceIds(db, orgId);
    const picked = db
      .select({ id: actions.id })
      .from(actions)
      .where(and(hit, own.length ? inArray(actions.serviceId, own) : sql`false`))
      .limit(SEARCH_CANDIDATES);
    const rest = db.select({ id: actions.id }).from(actions).where(hit).limit(200);
    const found = await db
      .select({ a: actions, slug: services.slug })
      .from(actions)
      .innerJoin(services, eq(services.id, actions.serviceId))
      .where(or(inArray(actions.id, picked), inArray(actions.id, rest)))
      .orderBy(desc(sql`ts_rank(${vector}, ${tsq}) + case when ${bulk} then 0 else 0.15 end`), asc(actions.key))
      .limit(req.limit)
      .offset(req.offset);
    return { items: found.map((r) => toActionDTO(r.a, { slug: r.slug }, null, undefined)), total: found.length, limit: req.limit, offset: req.offset };
  }

  let where = and(...conds);
  let rank: SQL | null = null;
  let total = 0;
  const countCapped = async (w: SQL | undefined) => {
    const capped = db.select({ id: actions.id }).from(actions).where(w).limit(SEARCH_CANDIDATES).as("capped");
    const [row] = await db.select({ n: sql<number>`count(*)` }).from(capped);
    return Number(row?.n ?? 0);
  };
  if (!q) {
    total = await countCapped(where);
  } else {
    for (const [i, tsq] of tries.entries()) {
      const match = i === 0 ? or(sql`${vector} @@ ${tsq}`, eq(actions.key, q))! : sql`${vector} @@ ${tsq}`;
      const candidates = and(...conds, match);
      total = await countCapped(candidates);
      if (!total) continue;
      where = inArray(actions.id, db.select({ id: actions.id }).from(actions).where(candidates).limit(SEARCH_CANDIDATES));
      // Hand-picked sites get a small head start over the bulk-added organisation sites.
      rank = sql`ts_rank(${vector}, ${tsq}) + case when ${actions.key} = ${q} then 1 else 0 end + case when ${services.slug} like 'org-%' or ${services.slug} like 'mcp-%' then 0 else 0.15 end`;
      break;
    }
    if (!rank) return { items: [], total: 0, limit: req.limit, offset: req.offset };
  }

  const rows = await db
    .select({ a: actions, slug: services.slug, wfVersion: workflowVersions.version })
    .from(actions)
    .innerJoin(services, eq(services.id, actions.serviceId))
    .leftJoin(workflowVersions, eq(workflowVersions.id, actions.currentWorkflowId))
    .where(where)
    .orderBy(...(rank ? [desc(rank)] : []), asc(actions.key))
    .limit(req.limit)
    .offset(req.offset);
  const aggs = await actionAggregates(db, orgId, "action_id", rows.map((r) => r.a.id));
  return {
    items: rows.map((r) => toActionDTO(r.a, { slug: r.slug }, r.wfVersion !== null ? { version: r.wfVersion } : null, aggs.get(r.a.id))),
    total,
    limit: req.limit,
    offset: req.offset,
  };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function findAction(db: Database, orgId: string, idOrKey: string) {
  const cond = UUID.test(idOrKey) ? eq(actions.id, idOrKey) : eq(actions.key, idOrKey);
  const [row] = await db
    .select({ a: actions, slug: services.slug })
    .from(actions)
    .innerJoin(services, eq(services.id, actions.serviceId))
    .where(and(eq(actions.orgId, orgId), cond))
    .limit(1);
  return row ?? null;
}

export function toWorkflowDTO(w: typeof workflowVersions.$inferSelect, agg?: ActionAggregates): WorkflowVersionDTO {
  return {
    id: w.id,
    actionId: w.actionId,
    version: w.version,
    status: w.status as WorkflowVersionDTO["status"],
    definition: w.definition,
    hash: w.hash,
    createdBy: w.createdBy,
    approvedBy: w.approvedBy,
    parentVersionId: w.parentVersionId,
    createdAt: w.createdAt.toISOString(),
    production: agg?.production ?? EMPTY_RELIABILITY,
    sandbox: agg?.sandbox ?? EMPTY_RELIABILITY,
  };
}

export async function getWorkflow(db: Database, orgId: string, id: string): Promise<WorkflowVersionDTO | null> {
  if (!UUID.test(id)) return null;
  const [w] = await db.select().from(workflowVersions).where(and(eq(workflowVersions.orgId, orgId), eq(workflowVersions.id, id))).limit(1);
  if (!w) return null;
  const aggs = await actionAggregates(db, orgId, "workflow_version_id", [w.id]);
  return toWorkflowDTO(w, aggs.get(w.id));
}

export async function getActionDetail(db: Database, orgId: string, idOrKey: string, agentId?: string): Promise<ActionDetailDTO | null> {
  const row = await findAction(db, orgId, idOrKey);
  if (!row) return null;
  const a = row.a;
  const wfs = await db.select().from(workflowVersions).where(eq(workflowVersions.actionId, a.id)).orderBy(desc(workflowVersions.version));
  const [aggs, wfAggs] = await Promise.all([actionAggregates(db, orgId, "action_id", [a.id]), actionAggregates(db, orgId, "workflow_version_id", wfs.map((w) => w.id))]);
  const current = wfs.find((w) => w.id === a.currentWorkflowId) ?? null;
  const perf = (await db.execute(sql`
    select to_char(date_trunc('day', created_at), 'YYYY-MM-DD') as day, count(*) as executions,
      count(*) filter (where status = 'VERIFIED_SUCCESS') as successes,
      coalesce(avg(duration_ms), 0) as lat, coalesce(avg(cost_usd), 0) as cost
    from executions where org_id = ${orgId} and action_id = ${a.id} and created_at > now() - interval '30 days'
    group by 1 order by 1`)) as unknown as Row[];
  const recent = await listExecutions(db, orgId, { actionId: a.id, ...(agentId !== undefined ? { agentId } : {}), limit: 20, offset: 0 });
  return {
    ...toActionDTO(a, { slug: row.slug }, current, aggs.get(a.id)),
    workflows: wfs.map((w) => toWorkflowDTO(w, wfAggs.get(w.id))),
    recentExecutions: recent.items,
    performance: perf.map((p) => ({ day: String(p.day), executions: num(p.executions), successes: num(p.successes), avgLatencyMs: num(p.lat), avgCostUsd: num(p.cost) })),
  };
}

export async function categories(db: Database, orgId: string): Promise<string[]> {
  const rows = await db.selectDistinct({ c: actions.category }).from(actions).where(eq(actions.orgId, orgId));
  return rows.map((r) => r.c).sort();
}


/** One page of usable actions in id order, for building the in-memory search index. Pass the last id to continue. */
export async function actionsForIndex(
  db: Database,
  orgId: string,
  afterId: string | null,
  limit = 5_000,
): Promise<Array<{ id: string; key: string; name: string; description: string; category: string; serviceSlug: string; sideEffect: string; needsInput: boolean }>> {
  return db
    .select({
      id: actions.id,
      key: actions.key,
      name: actions.name,
      description: sql<string>`left(${actions.description}, 200)`,
      category: actions.category,
      serviceSlug: services.slug,
      sideEffect: actions.sideEffect,
      needsInput: sql<boolean>`case when jsonb_typeof(${actions.inputSchema}->'required') = 'array' then jsonb_array_length(${actions.inputSchema}->'required') > 0 else false end`,
    })
    .from(actions)
    .innerJoin(services, eq(services.id, actions.serviceId))
    .where(and(eq(actions.orgId, orgId), eq(actions.status, "active"), afterId ? sql`${actions.id} > ${afterId}::uuid` : undefined))
    .orderBy(asc(actions.id))
    .limit(limit);
}

/** Full records for a handful of action keys, in the order given. Keys that no longer exist are left out. */
export async function actionsByKeys(db: Database, orgId: string, keys: string[]): Promise<ActionDTO[]> {
  if (!keys.length) return [];
  const rows = await db
    .select({ a: actions, slug: services.slug, wfVersion: workflowVersions.version })
    .from(actions)
    .innerJoin(services, eq(services.id, actions.serviceId))
    .leftJoin(workflowVersions, eq(workflowVersions.id, actions.currentWorkflowId))
    .where(and(eq(actions.orgId, orgId), inArray(actions.key, keys)));
  const aggs = await actionAggregates(db, orgId, "action_id", rows.map((r) => r.a.id));
  const byKey = new Map(rows.map((r) => [r.a.key, toActionDTO(r.a, { slug: r.slug }, r.wfVersion !== null ? { version: r.wfVersion } : null, aggs.get(r.a.id))]));
  return keys.flatMap((k) => (byKey.has(k) ? [byKey.get(k)!] : []));
}
