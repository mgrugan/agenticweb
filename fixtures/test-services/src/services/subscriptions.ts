import type { FastifyInstance } from "fastify";
import { applyFaults, authorize, errorResponse, errorSchema, providerError, security, type ServiceContext } from "../util.js";

export interface SubscriptionsState {
  subs: Map<string, { subscriptionId: string; plan: string; status: "active" | "paused" | "cancelled"; priceUsd: number; renewsOn: string; customerId: string }>;
  invoices: Array<{ invoiceId: string; subscriptionId: string; amountUsd: number; issuedOn: string; status: "paid" | "open" }>;
}

export function createSubscriptionsState(): SubscriptionsState {
  const plans: Array<[string, number]> = [["streaming-premium", 15.99], ["cloud-storage-2tb", 9.99], ["news-digital", 12], ["fitness-plus", 29]];
  const subs: SubscriptionsState["subs"] = new Map();
  plans.forEach(([plan, priceUsd], i) => {
    const subscriptionId = `SUB-${String(i + 1).padStart(3, "0")}`;
    subs.set(subscriptionId, { subscriptionId, plan, status: "active", priceUsd, renewsOn: `2026-12-${String(10 + i * 4).padStart(2, "0")}`, customerId: "CUS-1" });
  });
  const invoices = [...subs.values()].flatMap((s, i) => [
    { invoiceId: `INV-${i + 1}-10`, subscriptionId: s.subscriptionId, amountUsd: s.priceUsd, issuedOn: "2026-10-01", status: "paid" as const },
    { invoiceId: `INV-${i + 1}-11`, subscriptionId: s.subscriptionId, amountUsd: s.priceUsd, issuedOn: "2026-11-01", status: (i === 2 ? "open" : "paid") as "paid" | "open" },
  ]);
  return { subs, invoices };
}

const subSchema = {
  type: "object",
  required: ["subscriptionId", "plan", "status", "priceUsd"],
  properties: { subscriptionId: { type: "string" }, plan: { type: "string" }, status: { type: "string", enum: ["active", "paused", "cancelled"] }, priceUsd: { type: "number" }, renewsOn: { type: "string" }, customerId: { type: "string" } },
};
const subIdParam = { name: "subscriptionId", in: "path", required: true, schema: { type: "string", pattern: "^SUB-[0-9]{3}$" }, example: "SUB-001" };

export function subscriptionsSpec(ctx: ServiceContext) {
  return {
    openapi: "3.0.3",
    info: { title: "Demo Subscriptions API", version: "1.0.0", description: "Deterministic sandbox subscription management." },
    servers: [{ url: `${ctx.baseUrl}/subscriptions` }],
    ...security,
    paths: {
      "/subscriptions": {
        get: { operationId: "listSubscriptions", summary: "List subscriptions", tags: ["subscriptions"], "x-action-key": "subscriptions.subscriptions.list", responses: { "200": { description: "Subscriptions", content: { "application/json": { schema: { type: "object", required: ["subscriptions"], properties: { subscriptions: { type: "array", items: subSchema } } } } } } } },
      },
      "/subscriptions/{subscriptionId}": {
        get: { operationId: "getSubscription", summary: "Get a subscription", tags: ["subscriptions"], "x-action-key": "subscriptions.subscriptions.get", parameters: [subIdParam], responses: { "200": { description: "Subscription", content: { "application/json": { schema: subSchema } } }, "404": errorResponse } },
      },
      "/subscriptions/{subscriptionId}/pause": {
        post: {
          operationId: "pauseSubscription",
          summary: "Pause a subscription",
          description: "Pauses billing. Reversible via resume.",
          tags: ["subscriptions"],
          "x-action-key": "subscriptions.subscriptions.pause",
          "x-side-effect": "write_reversible",
          "x-verify-with": { operationId: "getSubscription", arguments: { subscriptionId: "$input.subscriptionId" }, condition: "followUp.body.status == 'paused'" },
          parameters: [subIdParam],
          responses: { "200": { description: "Paused", content: { "application/json": { schema: subSchema } } }, "404": errorResponse, "409": errorResponse },
        },
      },
      "/subscriptions/{subscriptionId}/resume": {
        post: { operationId: "resumeSubscription", summary: "Resume a paused subscription", tags: ["subscriptions"], "x-action-key": "subscriptions.subscriptions.resume", "x-side-effect": "write_reversible", "x-verify-with": { operationId: "getSubscription", arguments: { subscriptionId: "$input.subscriptionId" }, condition: "followUp.body.status == 'active'" }, parameters: [subIdParam], responses: { "200": { description: "Resumed", content: { "application/json": { schema: subSchema } } }, "404": errorResponse, "409": errorResponse } },
      },
      "/subscriptions/{subscriptionId}/cancel": {
        post: { operationId: "cancelSubscription", summary: "Cancel a subscription", description: "Permanently cancels. Irreversible.", tags: ["subscriptions"], "x-action-key": "subscriptions.subscriptions.cancel", "x-side-effect": "write_irreversible", parameters: [subIdParam], responses: { "200": { description: "Cancelled", content: { "application/json": { schema: subSchema } } } } },
      },
      "/invoices": {
        get: { operationId: "listInvoices", summary: "List invoices", tags: ["invoices"], "x-action-key": "subscriptions.invoices.list", parameters: [{ name: "status", in: "query", required: false, schema: { type: "string", enum: ["paid", "open"] } }], responses: { "200": { description: "Invoices", content: { "application/json": { schema: { type: "object", required: ["invoices"], properties: { invoices: { type: "array", items: { type: "object", required: ["invoiceId", "amountUsd", "status"], properties: { invoiceId: { type: "string" }, subscriptionId: { type: "string" }, amountUsd: { type: "number" }, issuedOn: { type: "string" }, status: { type: "string" } } } } } } } } } } },
      },
    },
    components: { ...security.components, schemas: { Error: errorSchema } },
  };
}

export function registerSubscriptions(app: FastifyInstance, ctx: ServiceContext, getState: () => SubscriptionsState) {
  app.register(
    async (r) => {
      r.get("/openapi.json", async () => subscriptionsSpec(ctx));
      r.addHook("preHandler", async (req, reply) => {
        if (req.url.endsWith("/openapi.json")) return;
        if (!authorize(ctx, req, reply)) return reply;
        if (await applyFaults(ctx, "subscriptions", reply)) return reply;
      });
      r.get("/subscriptions", async () => ({ subscriptions: [...getState().subs.values()] }));
      r.get<{ Params: { subscriptionId: string } }>("/subscriptions/:subscriptionId", async (req, reply) => getState().subs.get(req.params.subscriptionId) ?? providerError(reply, 404, "SUBSCRIPTION_NOT_FOUND", "subscription not found"));
      const transition = (from: string[], to: "active" | "paused" | "cancelled") => async (req: { params: { subscriptionId: string } }, reply: import("fastify").FastifyReply) => {
        const s = getState().subs.get(req.params.subscriptionId);
        if (!s) return providerError(reply, 404, "SUBSCRIPTION_NOT_FOUND", "subscription not found");
        if (s.status === to) return s;
        if (!from.includes(s.status)) return providerError(reply, 409, "INVALID_TRANSITION", `cannot move from ${s.status} to ${to}`);
        s.status = to;
        return s;
      };
      r.post<{ Params: { subscriptionId: string } }>("/subscriptions/:subscriptionId/pause", transition(["active"], "paused"));
      r.post<{ Params: { subscriptionId: string } }>("/subscriptions/:subscriptionId/resume", transition(["paused"], "active"));
      r.post<{ Params: { subscriptionId: string } }>("/subscriptions/:subscriptionId/cancel", transition(["active", "paused"], "cancelled"));
      r.get<{ Querystring: { status?: string } }>("/invoices", async (req) => ({ invoices: getState().invoices.filter((i) => !req.query.status || i.status === req.query.status) }));
    },
    { prefix: "/subscriptions" },
  );
}
