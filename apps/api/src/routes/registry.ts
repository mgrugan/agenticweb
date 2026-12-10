import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { categories, createService, findService, getActionDetail, listServices, registryCounts, registrySites, setServiceAuthorization } from "@iae/database";
import { ActionSearchRequestZ, ActionStatus, TargetType } from "@iae/shared-types";
import { findActions } from "../search-index.js";
import type { AppContext } from "../context.js";
import { ownerScope, requireScope } from "../context.js";
import { ApiError, notFound } from "../errors.js";
import { checkUrl } from "@iae/policy-engine";

/**
 * Totals and the public list are read by the website for every visitor snapshot. They are kept in memory and
 * refreshed in the background, so a busy database never makes the website wait (or give up) on them.
 */
const KEEP_MS = 5 * 60_000;
const kept = new Map<string, { at: number; value: unknown; refreshing: Promise<unknown> | null }>();
function remembered<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = kept.get(key);
  if (hit && hit.value !== undefined && Date.now() - hit.at < KEEP_MS) return Promise.resolve(hit.value as T);
  const entry = hit ?? { at: 0, value: undefined, refreshing: null };
  kept.set(key, entry);
  entry.refreshing ??= load()
    .then((value) => {
      entry.value = value;
      entry.at = Date.now();
      return value;
    })
    .finally(() => (entry.refreshing = null));
  if (entry.value !== undefined) {
    entry.refreshing.catch(() => undefined);
    return Promise.resolve(entry.value as T);
  }
  return entry.refreshing as Promise<T>;
}

export async function registryRoutes(app: FastifyInstance, ctx: AppContext) {
  const r = app.withTypeProvider<ZodTypeProvider>();
  const { db } = ctx;

  r.get("/v1/services", { schema: { tags: ["registry"], summary: "List indexed services" } }, async (req) => {
    const a = requireScope(req, "actions:read");
    return { items: await listServices(db, a.orgId) };
  });

  r.get("/v1/registry/counts", { schema: { tags: ["registry"], summary: "How many websites and actions are usable right now" } }, async (req) => {
    const a = requireScope(req, "actions:read");
    return remembered(`counts:${a.orgId}`, () => registryCounts(db, a.orgId));
  });

  r.get("/v1/registry/sites", { schema: { tags: ["registry"], summary: "Every usable action in compact form, for listing websites" } }, async (req) => {
    const a = requireScope(req, "actions:read");
    return { items: await remembered(`sites:${a.orgId}`, () => registrySites(db, a.orgId)) };
  });

  r.post(
    "/v1/services",
    {
      schema: {
        tags: ["registry"],
        summary: "Register a service (admin). Discovery only runs against explicitly authorised services.",
        body: z
          .object({
            slug: z.string().regex(/^[a-z0-9][a-z0-9-]{1,48}$/),
            name: z.string().min(1).max(100),
            category: z.string().min(1).max(50),
            baseUrl: z.string().url(),
            specUrl: z.string().url().nullable().default(null),
            targetType: TargetType.default("openapi"),
            allowedDomains: z.array(z.string().min(1)).max(20).default([]),
            sandbox: z.boolean().default(true),
            authorized: z.boolean().default(false),
            authorizationNote: z.string().max(500).nullable().default(null),
            approvedSelectors: z.array(z.string()).max(50).default([]),
          })
          .strict(),
      },
    },
    async (req, reply) => {
      const a = requireScope(req, "admin");
      const b = req.body;
      // Resolve-time SSRF checks happen on every request; here we reject obviously disallowed URLs early.
      const allowed = b.allowedDomains.length ? b.allowedDomains : [new URL(b.baseUrl).hostname];
      for (const u of [b.baseUrl, b.specUrl].filter(Boolean) as string[]) {
        const verdict = await checkUrl(u, { allowedDomains: allowed, privateHostAllowlist: ctx.config.privateHostAllowlist });
        if (!verdict.allowed) throw new ApiError(400, "URL_NOT_ALLOWED", verdict.reason);
      }
      if (await findService(db, a.orgId, b.slug)) throw new ApiError(409, "CONFLICT", "service slug already exists");
      const svc = await createService(db, a.orgId, { ...b, allowedDomains: allowed });
      reply.status(201);
      return svc;
    },
  );

  r.post(
    "/v1/services/:id/authorization",
    { schema: { tags: ["registry"], summary: "Grant or revoke discovery/execution authorisation for a service (admin)", params: z.object({ id: z.string() }), body: z.object({ authorized: z.boolean(), note: z.string().max(500).nullable().default(null) }).strict() } },
    async (req) => {
      const a = requireScope(req, "admin");
      const svc = await findService(db, a.orgId, req.params.id);
      if (!svc) throw notFound("service");
      await setServiceAuthorization(db, a.orgId, svc.id, req.body.authorized, req.body.note);
      return { ok: true };
    },
  );

  const ListQ = z.object({
    service: z.string().optional(),
    status: ActionStatus.optional(),
    category: z.string().optional(),
    q: z.string().max(500).optional(),
    limit: z.coerce.number().int().min(1).max(200).default(50),
    offset: z.coerce.number().int().min(0).default(0),
  });
  r.get("/v1/actions", { schema: { tags: ["registry"], summary: "List actions", querystring: ListQ } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const q = req.query;
    return findActions(db, a.orgId, { query: q.q ?? "", ...(q.service ? { service: q.service } : {}), ...(q.category ? { category: q.category } : {}), ...(q.status ? { status: q.status } : {}), limit: q.limit, offset: q.offset });
  });

  r.post("/v1/actions/search", { schema: { tags: ["registry"], summary: "Keyword search over actions (Postgres full-text; pgvector-ready)", body: ActionSearchRequestZ } }, async (req) => {
    const a = requireScope(req, "actions:read");
    return findActions(db, a.orgId, req.body, (msg, extra) => app.log.info(extra ?? {}, msg));
  });

  r.get("/v1/actions/facets", { schema: { tags: ["registry"], summary: "Filter facets for the action explorer" } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const svcs = await listServices(db, a.orgId);
    return { categories: await categories(db, a.orgId), services: svcs.map((s) => ({ slug: s.slug, name: s.name })) };
  });

  r.get("/v1/actions/:id", { schema: { tags: ["registry"], summary: "Action detail by id or key", params: z.object({ id: z.string().min(1).max(200) }) } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const d = await getActionDetail(db, a.orgId, req.params.id, ownerScope(a));
    if (!d) throw notFound("action");
    return d;
  });
}
