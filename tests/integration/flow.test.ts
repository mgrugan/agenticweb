import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { ActionDetailDTO, ActionDTO, AnalyticsDTO, AskResponseDTO, ExecutionReceipt, ExecutionResultDTO, Paginated } from "@iae/shared-types";
import { searchIndexSizes } from "../../apps/api/src/search-index.js";
import { infraAvailable, startHarness, type Harness } from "./harness.js";

const available = await infraAvailable();
if (!available) console.warn("[integration] PostgreSQL/Redis not reachable — integration tests skipped (see README: Testing)");

describe.skipIf(!available)("end-to-end: discover → publish → execute → receipt → service change → self-repair → approval", () => {
  let h: Harness;
  beforeAll(async () => {
    h = await startHarness();
  });
  afterAll(async () => {
    await h?.stop();
  });

  const exec = (body: unknown, key?: string, headers?: Record<string, string>) => h.call<ExecutionResultDTO & { error?: { code: string } }>("POST", "/v1/executions", { key: key ?? h.agentKey, body, ...(headers ? { headers } : {}) });

  it("serves health and OpenAPI without auth, and rejects unauthenticated / under-scoped requests", async () => {
    expect((await h.call("GET", "/health", { key: null })).body).toMatchObject({ ok: true, db: true, redis: true });
    const spec = await h.call<{ paths: Record<string, unknown> }>("GET", "/openapi.json", { key: null });
    expect(Object.keys(spec.body.paths)).toEqual(expect.arrayContaining(["/v1/actions", "/v1/executions", "/v1/discovery/jobs", "/v1/compute/status"]));
    expect((await h.call("GET", "/v1/services", { key: null })).status).toBe(401);
    expect((await h.call("GET", "/v1/services", { key: "iae_deadbeef_notARealKeyButWellFormed123" })).status).toBe(401);
    expect((await h.call("GET", "/v1/permissions", { key: h.agentKey })).status).toBe(403);
  });

  it("refuses to register services pointing at private or metadata addresses (SSRF)", async () => {
    const r = await h.call<{ error: { code: string } }>("POST", "/v1/services", {
      body: { slug: "evil", name: "Evil", category: "x", baseUrl: "http://169.254.169.254/latest", specUrl: null, targetType: "openapi", allowedDomains: ["169.254.169.254"] },
    });
    expect(r.status).toBe(400);
    expect(r.body.error.code).toBe("URL_NOT_ALLOWED");
  });

  it("refuses discovery on a service that has not been explicitly authorised", async () => {
    const created = await h.call<{ id: string }>("POST", "/v1/services", {
      body: { slug: "unauthorised-shop", name: "Unauthorised", category: "commerce", baseUrl: "http://localhost:4199/commerce", specUrl: "http://localhost:4199/commerce/openapi.json", allowedDomains: ["localhost"], authorized: false },
    });
    expect(created.status).toBe(201);
    const r = await h.call<{ error: { code: string } }>("POST", "/v1/discovery/jobs", { body: { serviceId: "unauthorised-shop" } });
    expect(r.status).toBe(403);
    expect(r.body.error.code).toBe("SERVICE_NOT_AUTHORIZED");
  });

  let trackActionId = "";
  it("discovers, validates and publishes commerce actions on a distributed worker", async () => {
    const sub = await h.call<{ id: string; status: string }>("POST", "/v1/discovery/jobs", { body: { serviceId: "demo-commerce", minValidation: { minSamples: 5, minWilsonLowerBound: 0.5 } } });
    expect(sub.status).toBe(201);
    const job = (await h.waitForJob(sub.body.id)) as unknown as { status: string; actionsPublished: number; workerId: string; candidates: Array<{ actionKey: string; status: string; sideEffect: string; validation: { attempts: number } }>; provenance: string };
    expect(job.status).toBe("completed");
    expect(job.workerId).toBe("test-worker");
    expect(job.provenance).toBe("deterministic");
    expect(job.actionsPublished).toBeGreaterThanOrEqual(4);
    const byKey = Object.fromEntries(job.candidates.map((c) => [c.actionKey, c]));
    expect(byKey["commerce.orders.track"]?.status).toBe("published");
    // irreversible operations are never executed by autonomous discovery
    expect(byKey["commerce.orders.cancel"]?.status).toBe("awaiting_approval");
    expect(byKey["commerce.orders.cancel"]?.validation.attempts).toBe(0);

    const list = await h.call<Paginated<ActionDTO>>("POST", "/v1/actions/search", { key: h.agentKey, body: { query: "track order shipment" } });
    expect(list.body.items[0]?.key).toBe("commerce.orders.track");
    trackActionId = list.body.items[0]!.id;
    const detail = await h.call<ActionDetailDTO>("GET", `/v1/actions/commerce.orders.track`, { key: h.agentKey });
    expect(detail.body.status).toBe("active");
    expect(detail.body.sandbox.total).toBeGreaterThanOrEqual(5);
    expect(detail.body.sandbox.wilsonLower).toBeGreaterThanOrEqual(0.5);
  });

  let executionId = "";
  it("executes the cached workflow with verification, receipts and idempotency", async () => {
    const body = { action: "commerce.orders.track", inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox" } };
    const r = await exec(body, undefined, { "idempotency-key": "it-track-000001" });
    expect(r.status).toBe(200);
    expect(r.body.execution.status).toBe("VERIFIED_SUCCESS");
    expect(r.body.execution.strategy).toBe("cached_workflow");
    expect(r.body.receipt!.evidence.map((e) => e.type)).toEqual(expect.arrayContaining(["provider_response", "schema_validation"]));
    executionId = r.body.execution.id;

    const again = await exec(body, undefined, { "idempotency-key": "it-track-000001" });
    expect(again.body.execution.id).toBe(executionId);

    const receipt = await h.call<ExecutionReceipt & { hashValid: boolean }>("GET", `/v1/executions/${executionId}/receipt`, { key: h.agentKey });
    expect(receipt.body.hashValid).toBe(true);
    expect(receipt.body.actionKey).toBe("commerce.orders.track");
  });

  it("answers worded searches from the in-memory index once it is built", async () => {
    const search = () => h.call<Paginated<ActionDTO>>("POST", "/v1/actions/search", { key: h.agentKey, body: { query: "track order shipment", status: "active" } });
    expect((await search()).body.items[0]?.key).toBe("commerce.orders.track");
    for (let i = 0; i < 40 && !searchIndexSizes().length; i++) await new Promise((r) => setTimeout(r, 100));
    expect(searchIndexSizes()[0]).toBeGreaterThanOrEqual(4);
    const fromIndex = await search();
    expect(fromIndex.body.items[0]?.key).toBe("commerce.orders.track");
    expect(fromIndex.body.items[0]?.sandbox.total).toBeGreaterThanOrEqual(5);
    expect(fromIndex.body.total).toBeGreaterThanOrEqual(1);
    const none = await h.call<Paginated<ActionDTO>>("POST", "/v1/actions/search", { key: h.agentKey, body: { query: "zzzz qqqq", status: "active" } });
    expect(none.body.items).toEqual([]);
  });

  it("reuses a recent read-only result for the same inputs, unless a fresh one is asked for", async () => {
    const body = { action: "commerce.orders.track", inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox" } };
    const first = await exec(body);
    expect(first.body.execution.status).toBe("VERIFIED_SUCCESS");
    expect(first.body.cached).toBeUndefined();
    const second = await exec(body);
    expect(second.body.cached).toBe(true);
    expect(second.body.execution.id).toBe(first.body.execution.id);
    const fresh = await exec({ ...body, constraints: { environment: "sandbox", maxAgeSeconds: 0 } });
    expect(fresh.body.cached).toBeUndefined();
    expect(fresh.body.execution.id).not.toBe(first.body.execution.id);
    // Different inputs are a different call.
    const other = await exec({ ...body, inputs: { orderId: "ORD-778" } });
    expect(other.body.cached).toBeUndefined();
  });

  it("answers a whole question in one call: finds an action per part and runs what needs no input", async () => {
    const r = await h.call<AskResponseDTO>("POST", "/v1/ask", { key: h.agentKey, body: { question: "track my order shipment status" } });
    expect(r.status).toBe(200);
    expect(r.body.parts).toHaveLength(1);
    const part = r.body.parts[0]!;
    const all = [...(part.action ? [part.action] : []), ...part.alternatives];
    expect(all.map((a) => a.key)).toContain("commerce.orders.track");
    // Tracking needs an order id, so it is offered with its input fields and not run blind.
    expect(all.find((a) => a.key === "commerce.orders.track")?.needsInput).toBe(true);
    expect(part.action?.key).not.toBe("commerce.orders.track");
    if (part.action) expect(part.status).toBeTruthy();
    const findOnly = await h.call<AskResponseDTO>("POST", "/v1/ask", { key: h.agentKey, body: { question: "track my order shipment status", run: false } });
    expect(findOnly.body.parts[0]?.status).toBeNull();
    expect((await h.call("POST", "/v1/ask", { key: null, body: { question: "track my order" } })).status).toBe(401);
  });

  it("validates inputs against the action schema before executing", async () => {
    const r = await exec({ action: "commerce.orders.track", inputs: { orderId: "DROP TABLE" }, constraints: { environment: "sandbox" } });
    expect(r.status).toBe(400);
  });

  it("refuses production writes against a sandbox-only service", async () => {
    const r = await exec({ action: "commerce.returns.initiate", inputs: { orderId: "ORD-123", reason: "other" }, constraints: { environment: "production" } });
    expect(r.status).toBe(400);
    expect(r.body.error?.code).toBe("ENVIRONMENT_MISMATCH");
  });

  it("self-repairs after the service changes: disable → repair discovery → approval → new version", async () => {
    expect((await h.call("POST", "/v1/demo/service-change", { body: { version: 2 } })).status).toBe(200);
    const body = { action: "commerce.orders.track", inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox", strategy: "cached_workflow" } };
    // An untrusted agent's failures can't disable an action for everyone; the platform's own checks can.
    for (let i = 0; i < 3; i++) {
      const r = await exec(body);
      expect(r.body.execution.status).toBe("FAILED");
    }
    expect((await h.call<ActionDetailDTO>("GET", `/v1/actions/${trackActionId}`, { key: h.agentKey })).body.status).toBe("active");
    for (let i = 0; i < 3; i++) {
      const r = await exec(body, h.adminKey);
      expect(r.body.execution.status).toBe("FAILED");
      expect(r.body.execution.failureClass).toBe("structural");
    }
    const disabled = await h.call<ActionDetailDTO>("GET", `/v1/actions/${trackActionId}`, { key: h.agentKey });
    expect(disabled.body.status).toBe("disabled");

    const jobs = await h.call<{ items: Array<{ id: string; config: { reason: string; repairOfActionId?: string } }> }>("GET", "/v1/discovery/jobs");
    const repair = jobs.body.items.find((j) => j.config.reason === "repair" && j.config.repairOfActionId === trackActionId);
    expect(repair).toBeDefined();
    expect((await h.waitForJob(repair!.id)).status).toBe("completed");

    // never silently replaced: the repaired version waits for a human
    const approvals = await h.call<{ items: Array<{ id: string; subject: string; actionKey: string }> }>("GET", "/v1/approvals?status=pending");
    const ap = approvals.body.items.find((a) => a.subject === "workflow_publish" && a.actionKey === "commerce.orders.track");
    expect(ap).toBeDefined();
    expect((await exec(body)).body.execution.status).toBe("FAILED");

    expect((await h.call("POST", `/v1/approvals/${ap!.id}/approve`)).status).toBe(200);
    const fixed = await exec(body);
    expect(fixed.body.execution.status).toBe("VERIFIED_SUCCESS");
    expect(fixed.body.execution.workflowVersion).toBe(2);

    // history is preserved: v1 still exists, superseded, and can be inspected
    const detail = await h.call<ActionDetailDTO>("GET", `/v1/actions/${trackActionId}`, { key: h.agentKey });
    const versions = detail.body.workflows.map((w) => [w.version, w.status]);
    expect(versions).toEqual(expect.arrayContaining([[1, "superseded"], [2, "active"]]));
  });

  it("requires single-use human approval for irreversible operations", async () => {
    const cand = await h.db.query.discoveryCandidates.findFirst({ where: (c, { and, eq }) => and(eq(c.actionKey, "commerce.orders.cancel"), eq(c.status, "awaiting_approval")) });
    expect(cand).toBeDefined();
    expect((await h.call("POST", `/v1/discovery/candidates/${cand!.id}/publish`)).status).toBe(200);
    const orders = await exec({ action: "commerce.orders.list", inputs: {}, constraints: { environment: "sandbox" } });
    const processing = ((orders.body.output as { orders?: Array<{ orderId: string; status: string }> })?.orders ?? []).find((o) => o.status === "processing");
    const orderId = processing?.orderId ?? "ORD-101";
    const body = { action: "commerce.orders.cancel", inputs: { orderId }, constraints: { environment: "sandbox" } };
    const first = await exec(body);
    expect(first.status).toBe(202);
    expect(first.body.execution.status).toBe("APPROVAL_REQUIRED");
    const approvalId = (first.body.output as { approvalId: string }).approvalId;
    expect((await h.call("POST", `/v1/approvals/${approvalId}/approve`)).status).toBe(200);
    const approved = await exec({ ...body, approvalId });
    expect(["VERIFIED_SUCCESS", "FAILED"]).toContain(approved.body.execution.status);
    expect(approved.body.execution.status).not.toBe("APPROVAL_REQUIRED");
    const reuse = await exec({ ...body, approvalId });
    expect(reuse.body.execution.status).toBe("APPROVAL_REQUIRED");
  });

  it("computes analytics only from stored records, labelling provenance", async () => {
    const a = await h.call<AnalyticsDTO>("GET", "/v1/analytics");
    expect(a.status).toBe(200);
    // execution totals exclude discovery's own sandbox validation runs (those are discovery cost, not usage)
    const all = await h.call<Paginated<unknown>>("GET", "/v1/executions?limit=1");
    const validation = await h.call<Paginated<unknown>>("GET", "/v1/executions?limit=1&source=discovery");
    expect(validation.body.total).toBeGreaterThan(0);
    expect(a.body.totals.totalExecutions).toBe(all.body.total - validation.body.total);
    expect(a.body.provenanceBreakdown.seeded_demo ?? 0).toBe(0);
  });

  it("reports compute status including the test worker heartbeat-free queue view", async () => {
    const c = await h.call<{ redisConnected: boolean; queues: Record<string, unknown> }>("GET", "/v1/compute/status");
    expect(c.body.redisConnected).toBe(true);
    expect(Object.keys(c.body.queues)).toEqual(expect.arrayContaining(["discovery", "benchmark"]));
  });
});
