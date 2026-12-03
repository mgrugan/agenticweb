import { describe, expect, it } from "vitest";
import {
  amortization,
  discoveryPriority,
  fitPowerLaw,
  promotionDecision,
  selectRoute,
  shouldDisable,
  strategyUtility,
  updateConfidence,
  wilsonInterval,
} from "@iae/optimization-engine";

describe("Wilson score interval", () => {
  it("matches the textbook value for 8/10 at 95%", () => {
    const w = wilsonInterval(8, 10)!;
    expect(w.lower).toBeCloseTo(0.4902, 3);
    expect(w.upper).toBeCloseTo(0.9433, 3);
  });
  it("is conservative for small perfect samples", () => {
    expect(wilsonInterval(5, 5)!.lower).toBeCloseTo(0.5655, 3);
    expect(wilsonInterval(5, 5)!.upper).toBe(1);
  });
  it("returns null without samples and rejects impossible input", () => {
    expect(wilsonInterval(0, 0)).toBeNull();
    expect(() => wilsonInterval(3, 2)).toThrow(RangeError);
  });
  it("promotes only above both sample and lower-bound thresholds", () => {
    expect(promotionDecision(4, 4, { minSamples: 5, minWilsonLower: 0.5 }).promote).toBe(false);
    expect(promotionDecision(5, 5, { minSamples: 5, minWilsonLower: 0.5 }).promote).toBe(true);
    expect(promotionDecision(5, 5, { minSamples: 5, minWilsonLower: 0.6 }).promote).toBe(false);
  });
});

describe("discovery priority H(a) = D·ΔP·V/(C+M)", () => {
  it("computes the formula", () => {
    expect(discoveryPriority({ demand: 100, deltaP: 0.5, value: 0.2, discoveryCost: 0.5, maintenanceCost: 0.5 })).toBeCloseTo(10);
  });
  it("guards the denominator and validates inputs", () => {
    expect(Number.isFinite(discoveryPriority({ demand: 1, deltaP: 1, value: 1, discoveryCost: 0, maintenanceCost: 0 }))).toBe(true);
    expect(() => discoveryPriority({ demand: -1, deltaP: 0.5, value: 1, discoveryCost: 1, maintenanceCost: 1 })).toThrow();
    expect(() => discoveryPriority({ demand: 1, deltaP: 1.5, value: 1, discoveryCost: 1, maintenanceCost: 1 })).toThrow();
  });
});

describe("route utility = P·V − C − λ·latency", () => {
  const base = { valueUsd: 1, pSuccess: 0.9, costUsd: 0.01, latencyMs: 1000 };
  it("computes utility", () => {
    expect(strategyUtility(base, 0.01)).toBeCloseTo(0.9 - 0.01 - 0.01);
  });
  it("treats authorisation as a hard constraint even when utility is higher", () => {
    const r = selectRoute([
      { strategy: "fast", ...base, pSuccess: 0.99, permitted: false },
      { strategy: "slow", ...base, pSuccess: 0.5, permitted: true },
    ]);
    expect(r.selected?.strategy).toBe("slow");
  });
  it("respects a cost ceiling and selects nothing when no strategy qualifies", () => {
    const r = selectRoute([{ strategy: "a", ...base, costUsd: 5, permitted: true }], 0.001, 1);
    expect(r.selected).toBeNull();
  });
});

describe("amortisation", () => {
  it("has a finite break-even only when compiled execution is cheaper", () => {
    const cheaper = amortization({ executions: 100, rawAgentCostUsd: 0.05, compiledExecutionCostUsd: 0.001, discoveryCostUsd: 0.49, maintenanceCostUsd: 0 });
    expect(cheaper.breakEvenExecutions).toBeCloseTo(10);
    expect(cheaper.savingsUsd).toBeCloseTo(100 * 0.049 - 0.49);
    const dearer = amortization({ executions: 100, rawAgentCostUsd: 0.001, compiledExecutionCostUsd: 0.002, discoveryCostUsd: 1, maintenanceCostUsd: 0 });
    expect(dearer.breakEvenExecutions).toBeNull();
  });
});

describe("scaling analysis", () => {
  it("refuses to fit a law on insufficient data", () => {
    expect(fitPowerLaw([{ x: 1, y: 1 }, { x: 2, y: 2 }]).status).toBe("insufficient_data");
  });
  it("recovers an exact power law", () => {
    const pts = Array.from({ length: 10 }, (_, i) => ({ x: i + 1, y: 3 * (i + 1) ** 0.5 }));
    const fit = fitPowerLaw(pts);
    expect(fit.status).toBe("fitted");
    expect(fit.exponent).toBeCloseTo(0.5, 6);
    expect(fit.coefficient).toBeCloseTo(3, 6);
    expect(fit.r2).toBeCloseTo(1, 6);
  });
});

describe("confidence and disabling", () => {
  it("moves confidence towards outcomes and stays in [0,1]", () => {
    expect(updateConfidence(0.5, "success")).toBeGreaterThan(0.5);
    expect(updateConfidence(0.5, "failure")).toBeLessThan(0.5);
    let c = 1;
    for (let i = 0; i < 100; i++) c = updateConfidence(c, "failure");
    expect(c).toBeGreaterThanOrEqual(0);
  });
  it("disables after consecutive structural failures", () => {
    expect(shouldDisable({ consecutiveStructuralFailures: 3, confidence: 0.9, totalSamples: 50 }).disable).toBe(true);
    expect(shouldDisable({ consecutiveStructuralFailures: 2, confidence: 0.9, totalSamples: 50 }).disable).toBe(false);
  });
});
