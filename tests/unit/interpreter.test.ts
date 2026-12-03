import { describe, expect, it } from "vitest";
import { runWorkflow } from "@iae/execution-engine";
import { ConnectorError, StaticConnectorResolver, type Connector, type ConnectorResponse } from "@iae/integrations";
import { verifyOutcome } from "@iae/verification-engine";
import { returnWorkflow, trackWorkflow } from "./fixtures.js";

type Handler = (op: string, args: Record<string, unknown>) => Partial<ConnectorResponse> | Error;

function fakeShop(handler: Handler) {
  const calls: Array<{ op: string; args: Record<string, unknown>; idem: string | undefined }> = [];
  const c: Connector = {
    id: "shop",
    protocol: "openapi",
    listOperations: async () =>
      (
        [
          ["trackOrder", "read"],
          ["getReturn", "read"],
          ["initiateReturn", "write_reversible"],
        ] as const
      ).map(([operationId, sideEffect]) => ({ operationId, method: "GET", path: "/", summary: "", description: "", tags: [], parameters: [], requestBody: null, responseSchema: null, sideEffect })),
    invoke: async (op, args, ctx) => {
      calls.push({ op, args, idem: ctx.idempotencyKey });
      const r = handler(op, args);
      if (r instanceof Error) throw r;
      return { statusCode: 200, headers: {}, body: null, latencyMs: 1, ...r };
    },
  };
  return { resolver: new StaticConnectorResolver(new Map([["shop", c]])), calls };
}

const opts = (resolver: StaticConnectorResolver, allowed = ["read"] as Array<"read" | "write_reversible" | "write_irreversible">) => ({
  connectors: resolver,
  environment: "sandbox" as const,
  timeoutMs: 2000,
  allowedSideEffects: allowed,
});

describe("workflow interpreter", () => {
  it("executes a read workflow and produces verifiable evidence", async () => {
    const { resolver, calls } = fakeShop(() => ({ body: { orderId: "ORD-123", status: "in_transit" } }));
    const r = await runWorkflow(trackWorkflow, { orderId: "ORD-123" }, opts(resolver));
    expect(r.error).toBeNull();
    expect(r.output).toEqual({ orderId: "ORD-123", status: "in_transit" });
    expect(calls).toEqual([{ op: "trackOrder", args: { orderId: "ORD-123" }, idem: undefined }]);
    expect(verifyOutcome({ sideEffect: "read", evidence: r.evidence, output: r.output, outputSchema: trackWorkflow.outputSchema ?? null }).status).toBe("VERIFIED_SUCCESS");
  });

  it("treats a changed response shape as a structural failure (schema drift)", async () => {
    const { resolver } = fakeShop(() => ({ body: { id: "ORD-123", state: "in_transit" } }));
    const r = await runWorkflow(trackWorkflow, { orderId: "ORD-123" }, opts(resolver));
    const v = verifyOutcome({ sideEffect: "read", evidence: r.evidence, output: r.output, assertionFailed: r.assertionFailed, error: r.error });
    expect(v.status).toBe("FAILED");
    expect(v.failureClass).toBe("structural");
  });

  it("classifies a vanished operation as a structural failure", async () => {
    const { resolver } = fakeShop(() => new ConnectorError("operation shop.trackOrder no longer exists", "not_found"));
    const r = await runWorkflow(trackWorkflow, { orderId: "ORD-123" }, opts(resolver));
    expect(r.error?.failureClass).toBe("structural");
  });

  it("fails assertions when the provider returns an unexpected status", async () => {
    const { resolver } = fakeShop(() => ({ statusCode: 500, body: { error: { code: "BOOM", message: "x" } } }));
    const r = await runWorkflow(trackWorkflow, { orderId: "ORD-123" }, opts(resolver));
    expect(r.error).not.toBeNull();
  });

  it("refuses to dispatch writes the caller did not allow", async () => {
    const { resolver, calls } = fakeShop(() => ({ statusCode: 201, body: { returnId: "RET-1" } }));
    const r = await runWorkflow(returnWorkflow, { orderId: "ORD-123", reason: "other" }, opts(resolver, ["read"]));
    expect(r.error?.failureClass).toBe("policy");
    expect(r.writeDispatched).toBe(false);
    expect(calls).toHaveLength(0);
  });

  it("verifies a write with a follow-up read and forwards the idempotency key", async () => {
    const { resolver, calls } = fakeShop((op) => (op === "initiateReturn" ? { statusCode: 201, body: { returnId: "RET-1", orderId: "ORD-123", status: "requested" } } : { body: { returnId: "RET-1", status: "requested" } }));
    const r = await runWorkflow(returnWorkflow, { orderId: "ORD-123", reason: "other" }, { ...opts(resolver, ["read", "write_reversible"]), idempotencyKey: "idem-12345678" });
    expect(r.error).toBeNull();
    expect(r.writeDispatched).toBe(true);
    expect(calls.map((c) => c.op)).toEqual(["initiateReturn", "getReturn"]);
    expect(calls[0]!.idem).toBe("idem-12345678");
    expect(verifyOutcome({ sideEffect: "write_reversible", evidence: r.evidence, output: r.output, writeDispatched: r.writeDispatched }).status).toBe("VERIFIED_SUCCESS");
  });

  it("reports UNKNOWN when a write times out after dispatch", async () => {
    const { resolver } = fakeShop((op) => (op === "initiateReturn" ? new ConnectorError("timed out", "timeout") : { body: {} }));
    const r = await runWorkflow(returnWorkflow, { orderId: "ORD-123", reason: "other" }, opts(resolver, ["read", "write_reversible"]));
    const v = verifyOutcome({ sideEffect: "write_reversible", evidence: r.evidence, output: r.output, writeDispatched: r.writeDispatched, error: r.error });
    expect(v.status).toBe("UNKNOWN");
  });
});
