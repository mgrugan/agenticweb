import Fastify, { type FastifyInstance } from "fastify";
import { createCalendarState, registerCalendar, type CalendarState } from "./services/calendar.js";
import { createCommerceState, registerCommerce, type CommerceState } from "./services/commerce.js";
import { createDocumentsState, registerDocuments, type DocumentsState } from "./services/documents.js";
import { createSubscriptionsState, registerSubscriptions, type SubscriptionsState } from "./services/subscriptions.js";
import { registerTravel } from "./services/travel.js";
import type { ServiceContext } from "./util.js";

export const TEST_SERVICES = [
  { slug: "demo-commerce", path: "commerce", name: "Demo Commerce", category: "commerce" },
  { slug: "demo-calendar", path: "calendar", name: "Demo Calendar", category: "calendar" },
  { slug: "demo-documents", path: "documents", name: "Demo Documents", category: "documents" },
  { slug: "demo-travel", path: "travel", name: "Demo Travel", category: "travel" },
  { slug: "demo-subscriptions", path: "subscriptions", name: "Demo Subscriptions", category: "subscriptions" },
] as const;

export interface TestServicesOptions {
  baseUrl: string;
  sandboxKey?: string;
  logger?: boolean;
}

export interface TestServicesApp {
  app: FastifyInstance;
  ctx: ServiceContext;
  reset(): void;
  setCommerceVersion(v: 1 | 2): void;
}

/**
 * Five deterministic sandbox services. They expose realistic REST APIs (with OpenAPI specs)
 * and a small website, keep all state in memory, and never touch real accounts.
 */
export function buildTestServices(opts: TestServicesOptions): TestServicesApp {
  const app = Fastify({ logger: opts.logger ?? false });
  const ctx: ServiceContext = { baseUrl: opts.baseUrl.replace(/\/$/, ""), sandboxKey: opts.sandboxKey ?? "sandbox-test-key", faults: {} };
  let commerce: CommerceState = createCommerceState();
  let calendar: CalendarState = createCalendarState();
  let documents: DocumentsState = createDocumentsState();
  let subscriptions: SubscriptionsState = createSubscriptionsState();
  const bookings = new Map<string, unknown>();
  const reset = () => {
    const version = commerce.version;
    commerce = createCommerceState();
    commerce.version = version;
    calendar = createCalendarState();
    documents = createDocumentsState();
    subscriptions = createSubscriptionsState();
    bookings.clear();
    ctx.faults = {};
  };
  registerCommerce(app, ctx, () => commerce);
  registerCalendar(app, ctx, () => calendar);
  registerDocuments(app, ctx, () => documents);
  registerTravel(app, ctx, bookings);
  registerSubscriptions(app, ctx, () => subscriptions);

  app.get("/", async () => ({ services: TEST_SERVICES.map((s) => ({ ...s, baseUrl: `${ctx.baseUrl}/${s.path}`, specUrl: `${ctx.baseUrl}/${s.path}/openapi.json` })), commerceSchemaVersion: commerce.version }));
  app.get("/health", async () => ({ ok: true }));
  // Admin endpoints for demos and tests. Not part of any service's API surface.
  app.post("/_admin/reset", async () => {
    reset();
    return { ok: true };
  });
  app.post<{ Body: { version?: number } }>("/_admin/commerce/version", async (req, reply) => {
    const v = req.body?.version;
    if (v !== 1 && v !== 2) return reply.code(400).send({ error: { code: "INVALID", message: "version must be 1 or 2" } });
    commerce.version = v;
    return { ok: true, version: v };
  });
  app.post<{ Body: { service?: string; failEvery?: number; latencyMs?: number } }>("/_admin/faults", async (req, reply) => {
    const { service, failEvery = 0, latencyMs = 0 } = req.body ?? {};
    if (!service) return reply.code(400).send({ error: { code: "INVALID", message: "service required" } });
    ctx.faults[service] = { failEvery, latencyMs, counter: 0 };
    return { ok: true, faults: ctx.faults };
  });
  app.get("/_admin/state", async () => ({ commerceVersion: commerce.version, returns: commerce.returns.size, events: calendar.events.size, faults: ctx.faults }));
  return {
    app,
    ctx,
    reset,
    setCommerceVersion: (v) => {
      commerce.version = v;
    },
  };
}
