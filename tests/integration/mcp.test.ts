import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { infraAvailable, startHarness, type Harness } from "./harness.js";

const available = await infraAvailable();

/** Hosted MCP endpoint used by companies: a self-serve style key (read + execute only, sandbox grants). */
describe.skipIf(!available)("hosted MCP endpoint", () => {
  let h: Harness;
  let companyKey: string;

  const mcp = async (body: unknown, key: string | null) => {
    const res = await h.app.inject({
      method: "POST",
      url: "/mcp",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream", ...(key ? { authorization: `Bearer ${key}` } : {}) },
      payload: JSON.stringify(body),
    });
    return { status: res.statusCode, body: res.body ? (JSON.parse(res.body) as Record<string, any>) : null };
  };

  beforeAll(async () => {
    h = await startHarness();
    const job = await h.call<{ id: string }>("POST", "/v1/discovery/jobs", { body: { serviceId: "demo-commerce", mode: "sandbox", modelProvider: "deterministic", maxComputeBudgetUsd: 1 } });
    expect((await h.waitForJob(job.body.id)).status).toBe("completed");
    const agent = await h.call<{ id: string }>("POST", "/v1/agents", { body: { name: "acme-test", description: "company key" } });
    const key = await h.call<{ key: string }>("POST", `/v1/agents/${agent.body.id}/keys`, { body: { scopes: ["actions:read", "actions:execute"] } });
    companyKey = key.body.key;
  }, 120_000);
  afterAll(async () => {
    await h?.stop();
  });

  it("requires an API key", async () => {
    expect((await mcp({ jsonrpc: "2.0", id: 1, method: "tools/list" }, null)).status).toBe(401);
  });

  it("initializes and lists verified actions as tools", async () => {
    const init = await mcp({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } } }, companyKey);
    expect(init.status).toBe(200);
    expect(init.body?.result?.serverInfo?.name).toBe("internet-action-engine");
    const list = await mcp({ jsonrpc: "2.0", id: 2, method: "tools/list" }, companyKey);
    const names = (list.body?.result?.tools ?? []).map((t: { name: string }) => t.name);
    expect(names).toContain("commerce_orders_get");
  });

  it("runs a tool through the normal execution path, in the sandbox", async () => {
    const call = await mcp({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "commerce_orders_get", arguments: { orderId: "ORD-123" } } }, companyKey);
    expect(call.body?.result?.isError).toBe(false);
    const payload = JSON.parse(call.body?.result?.content?.[0]?.text ?? "{}");
    expect(payload.status).toBe("VERIFIED_SUCCESS");
    expect(payload.receipt?.environment).toBe("sandbox");
  });

  it("does not let a company key reach admin endpoints", async () => {
    expect((await h.call("GET", "/v1/permissions", { key: companyKey })).status).toBe(403);
    expect((await h.call("POST", "/v1/agents", { key: companyKey, body: { name: "x", description: null } })).status).toBe(403);
  });
});
