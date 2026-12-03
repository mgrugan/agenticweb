import { describe, expect, it } from "vitest";
import { compileExplorationPath, evaluateCondition, ExpressionError, hashWorkflow, parseCondition, resolveValue, validateWorkflow, type ConnectorCatalog } from "@iae/workflow-compiler";
import { returnWorkflow, trackWorkflow } from "./fixtures.js";

const catalog: ConnectorCatalog = {
  shop: {
    operations: {
      trackOrder: { sideEffect: "read", parameters: [{ name: "orderId", required: true }] },
      initiateReturn: { sideEffect: "write_reversible", parameters: [{ name: "body", required: true }] },
      getReturn: { sideEffect: "read", parameters: [{ name: "returnId", required: true }] },
      cancelOrder: { sideEffect: "write_irreversible", parameters: [{ name: "orderId", required: true }] },
    },
    browser: { approvedSelectors: ["#search-btn"] },
  },
};

describe("safe expression language", () => {
  const ctx = { input: { orderId: "ORD-1", n: 3 }, response: { statusCode: 200, body: { items: [1, 2], status: "ok" } } };
  it("resolves references and interpolation without eval", () => {
    expect(resolveValue("$input.orderId", ctx)).toBe("ORD-1");
    expect(resolveValue({ a: ["$response.body.status"] }, ctx)).toEqual({ a: ["ok"] });
    expect(resolveValue("order {{$input.orderId}}!", ctx)).toBe("order ORD-1!");
  });
  it("evaluates boolean conditions and helper functions", () => {
    expect(evaluateCondition("response.statusCode == 200 && len(response.body.items) > 1", ctx)).toBe(true);
    expect(evaluateCondition("!(input.n < 2) || false", ctx)).toBe(true);
    expect(evaluateCondition("contains(lower('ABC'), 'b')", ctx)).toBe(true);
    expect(evaluateCondition("exists(response.body.missing)", ctx)).toBe(false);
  });
  it("rejects anything that is not the expression grammar", () => {
    for (const bad of ["process.exit(1)", "constructor.constructor('x')()", "a = 1", "require('fs')", "`x`"]) {
      expect(() => parseCondition(bad), bad).toThrow(ExpressionError);
    }
  });
});

describe("workflow validation", () => {
  it("accepts a well-formed read workflow against the catalog", () => {
    const v = validateWorkflow(trackWorkflow, { catalog });
    expect(v.issues.filter((i) => i.severity === "error")).toEqual([]);
    expect(v.ok).toBe(true);
    expect(v.effectiveSideEffect).toBe("read");
  });
  it("rejects unknown step types and extra properties (strict DSL)", () => {
    const bad = { ...trackWorkflow, steps: [{ type: "run_code", code: "rm -rf /" }, ...trackWorkflow.steps] };
    expect(validateWorkflow(bad).ok).toBe(false);
  });
  it("rejects unknown operations and missing required arguments", () => {
    const wf = structuredClone(trackWorkflow) as unknown as { steps: Array<Record<string, unknown>> };
    wf.steps[0] = { ...wf.steps[0], operation: "deleteEverything" };
    expect(validateWorkflow(wf, { catalog }).ok).toBe(false);
    const wf2 = structuredClone(trackWorkflow) as unknown as { steps: Array<Record<string, unknown>> };
    wf2.steps[0] = { ...wf2.steps[0], arguments: {} };
    expect(validateWorkflow(wf2, { catalog }).ok).toBe(false);
  });
  it("rejects references to undefined variables", () => {
    const wf = structuredClone(trackWorkflow) as unknown as { steps: Array<Record<string, unknown>> };
    wf.steps[4] = { type: "return", value: "$nothing.here" };
    expect(validateWorkflow(wf, { catalog }).ok).toBe(false);
  });
  it("requires strong verification for write workflows", () => {
    expect(validateWorkflow(returnWorkflow, { catalog }).ok).toBe(true);
    const weak = structuredClone(returnWorkflow) as unknown as { steps: Array<Record<string, unknown>> };
    weak.steps[2] = { type: "verify_outcome", method: "provider_response", condition: "response.statusCode == 201" };
    expect(validateWorkflow(weak, { catalog }).ok).toBe(false);
  });
  it("flags a declared side effect weaker than the operations it calls", () => {
    const wf = structuredClone(trackWorkflow) as unknown as { steps: Array<Record<string, unknown>> };
    wf.steps[0] = { ...wf.steps[0], operation: "cancelOrder" };
    const v = validateWorkflow(wf, { catalog });
    expect(v.ok).toBe(false);
  });
  it("only allows clicks on approved selectors", () => {
    const wf = {
      ...trackWorkflow,
      steps: [
        { type: "browser_navigate", connector: "shop", path: "/ui" },
        { type: "browser_click", connector: "shop", selector: "#delete-account" },
        { type: "browser_select", connector: "shop", selector: ".result", all: true, saveAs: "rows" },
        { type: "assert", condition: "len(rows) > 0", message: "no rows" },
        { type: "return", value: "$rows" },
      ],
    };
    expect(validateWorkflow(wf, { catalog }).ok).toBe(false);
  });
  it("hashes canonically (key order does not matter)", () => {
    const reordered = Object.fromEntries(Object.entries(structuredClone(trackWorkflow)).reverse()) as typeof trackWorkflow;
    expect(hashWorkflow(reordered)).toBe(hashWorkflow(trackWorkflow));
  });
});

describe("exploration path compilation", () => {
  it("compiles a successful AI exploration path into a deterministic, validated workflow", () => {
    const res = compileExplorationPath(
      {
        actionKey: "commerce.orders.track",
        description: "Track an order",
        sideEffect: "read",
        inputs: { orderId: { type: "string", required: true } },
        calls: [{ connector: "shop", operation: "trackOrder", arguments: { orderId: "$input.orderId" } }],
        output: { from: "$response.body", schema: { type: "object", required: ["status"], properties: { status: { type: "string" } } } },
        verification: { method: "provider_response" },
      },
      1,
      catalog,
    );
    expect(res.ok).toBe(true);
    expect(res.hash).toMatch(/^[a-f0-9]{64}$/);
    expect(res.workflow!.steps.map((s) => s.type)).toContain("assert_schema");
    // deterministic: compiling the same path twice yields the same hash
    const again = compileExplorationPath({ actionKey: "commerce.orders.track", description: "Track an order", sideEffect: "read", inputs: { orderId: { type: "string", required: true } }, calls: [{ connector: "shop", operation: "trackOrder", arguments: { orderId: "$input.orderId" } }], output: { from: "$response.body", schema: { type: "object", required: ["status"], properties: { status: { type: "string" } } } }, verification: { method: "provider_response" } }, 1, catalog);
    expect(again.hash).toBe(res.hash);
  });
});
