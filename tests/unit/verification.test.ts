import { describe, expect, it } from "vitest";
import { buildReceipt, verifyOutcome, verifyReceiptHash } from "@iae/verification-engine";
import type { SchemaLite } from "@iae/shared-types";
import { classifyHttpFailure } from "@iae/execution-engine";

describe("evidence-based verification", () => {
  const schema: SchemaLite = { type: "object", required: ["status"], properties: { status: { type: "string" } } };
  it("verifies a read when the provider responded and the output matches the schema", () => {
    const r = verifyOutcome({ sideEffect: "read", evidence: [{ type: "provider_response", confirmed: true }], output: { status: "ok" }, outputSchema: schema });
    expect(r.status).toBe("VERIFIED_SUCCESS");
  });
  it("fails a read whose output violates the declared schema", () => {
    const r = verifyOutcome({ sideEffect: "read", evidence: [{ type: "provider_response", confirmed: true }], output: { nope: 1 }, outputSchema: schema });
    expect(r.status).toBe("FAILED");
  });
  it("never accepts a model's claim of success as evidence", () => {
    const r = verifyOutcome({ sideEffect: "write_reversible", evidence: [{ type: "model_claim", confirmed: true }], output: { status: "ok" } });
    expect(r.status).not.toBe("VERIFIED_SUCCESS");
    expect(r.evidence.find((e) => (e.type as string) === "model_claim")).toBeUndefined();
  });
  it("requires strong evidence for writes", () => {
    const weak = verifyOutcome({ sideEffect: "write_reversible", evidence: [{ type: "provider_response", confirmed: true }], output: {}, writeDispatched: true });
    expect(weak.status).not.toBe("VERIFIED_SUCCESS");
    const strong = verifyOutcome({ sideEffect: "write_reversible", evidence: [{ type: "provider_response", confirmed: true }, { type: "follow_up_request", confirmed: true }], output: {}, writeDispatched: true });
    expect(strong.status).toBe("VERIFIED_SUCCESS");
  });
  it("reports UNKNOWN when a write was dispatched but its outcome is uncertain (never assume success or failure)", () => {
    const r = verifyOutcome({ sideEffect: "write_irreversible", evidence: [], output: null, writeDispatched: true, error: { message: "socket hang up", failureClass: "timeout" } });
    expect(r.status).toBe("UNKNOWN");
  });
});

describe("receipts", () => {
  it("are tamper-evident", () => {
    const receipt = buildReceipt({
      executionId: "e1",
      actionId: "a1",
      actionKey: "commerce.orders.track",
      workflowVersion: 1,
      status: "VERIFIED_SUCCESS",
      strategy: "cached_workflow",
      environment: "sandbox",
      executionCost: 0.0002,
      estimatedCost: 0.0002,
      durationMs: 12,
      attempts: 1,
      modelCalls: 0,
      evidence: [{ type: "provider_response", confirmed: true }],
      failureClass: null,
      error: null,
      idempotencyKey: null,
      issuedAt: new Date(0).toISOString(),
    });
    expect(verifyReceiptHash(receipt)).toBe(true);
    expect(verifyReceiptHash({ ...receipt, executionCost: 0 })).toBe(false);
  });
});

describe("failure classification", () => {
  it("separates transient, structural, validation and rate-limit failures", () => {
    expect(classifyHttpFailure(503, null)).toBe("transient");
    expect(classifyHttpFailure(429, null)).toBe("rate_limited");
    expect(classifyHttpFailure(404, "Not Found")).toBe("structural");
    expect(classifyHttpFailure(404, { error: { code: "ORDER_NOT_FOUND", message: "x" } })).toBe("validation");
    expect(classifyHttpFailure(422, { error: { code: "INVALID", message: "x" } })).toBe("validation");
  });
});
