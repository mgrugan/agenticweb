/**
 * Mathematical optimisation engine.
 * Pure functions only: no I/O, fully deterministic and unit-testable.
 */

/* ------------------------------------------------------- reliability stats */

export interface WilsonInterval {
  lower: number;
  upper: number;
  center: number;
}

/** z for a two-sided 95% interval. */
export const Z_95 = 1.959963984540054;

/**
 * Wilson score interval for a binomial proportion.
 * Returns null when there are no completed attempts — we never assume reliability without data.
 */
export function wilsonInterval(successes: number, total: number, z = Z_95): WilsonInterval | null {
  if (!Number.isFinite(successes) || !Number.isFinite(total) || total <= 0) return null;
  if (successes < 0 || successes > total) throw new RangeError("successes must be within [0, total]");
  const p = successes / total;
  const z2 = z * z;
  const denom = 1 + z2 / total;
  const center = (p + z2 / (2 * total)) / denom;
  const margin = (z * Math.sqrt((p * (1 - p)) / total + z2 / (4 * total * total))) / denom;
  return { lower: Math.max(0, center - margin), upper: Math.min(1, center + margin), center };
}

/** Success rate = successes / completed attempts. Null when no completed attempts. */
export function successRate(successes: number, total: number): number | null {
  return total > 0 ? successes / total : null;
}

export interface PromotionPolicy {
  minSamples: number;
  minWilsonLower: number;
}

export interface PromotionDecision {
  promote: boolean;
  reason: string;
  wilson: WilsonInterval | null;
}

/** Decide whether a candidate workflow has enough evidence to be promoted. */
export function promotionDecision(successes: number, total: number, policy: PromotionPolicy): PromotionDecision {
  const wilson = wilsonInterval(successes, total);
  if (total < policy.minSamples) {
    return { promote: false, reason: `insufficient samples: ${total} < ${policy.minSamples}`, wilson };
  }
  if (!wilson || wilson.lower < policy.minWilsonLower) {
    return {
      promote: false,
      reason: `Wilson lower bound ${wilson ? wilson.lower.toFixed(3) : "n/a"} < required ${policy.minWilsonLower}`,
      wilson,
    };
  }
  return { promote: true, reason: `Wilson lower bound ${wilson.lower.toFixed(3)} ≥ ${policy.minWilsonLower} over ${total} samples`, wilson };
}

/* ------------------------------------------------------ discovery priority */

export interface PriorityInputs {
  /** D(a): expected execution demand over the forecast period. */
  demand: number;
  /** ΔP(a): expected improvement in success probability. */
  deltaP: number;
  /** V(a): estimated monetary value per successful execution (USD). */
  value: number;
  /** C(a): expected discovery cost (USD). */
  discoveryCost: number;
  /** M(a): estimated maintenance cost over the period (USD). */
  maintenanceCost: number;
}

/** Conservative defaults. All are overridable per organisation / action. */
export const DEFAULT_PRIORITY_PARAMS = {
  forecastDays: 30,
  defaultDemand: 10,
  defaultDeltaP: 0.3,
  defaultValueUsd: 0.05,
  defaultDiscoveryCostUsd: 0.05,
  defaultMaintenanceCostUsd: 0.02,
  minDenominatorUsd: 1e-6,
} as const;

/** H(a) = D(a) × ΔP(a) × V(a) / [C(a) + M(a)] */
export function discoveryPriority(i: PriorityInputs, minDenominator: number = DEFAULT_PRIORITY_PARAMS.minDenominatorUsd): number {
  for (const [k, v] of Object.entries(i)) {
    if (!Number.isFinite(v) || v < 0) throw new RangeError(`priority input ${k} must be a non-negative finite number`);
  }
  if (i.deltaP > 1) throw new RangeError("deltaP must be ≤ 1");
  const denom = Math.max(i.discoveryCost + i.maintenanceCost, minDenominator);
  return (i.demand * i.deltaP * i.value) / denom;
}

export interface AllocationCandidate<T> {
  item: T;
  priority: PriorityInputs;
  /** Hard constraint: unauthorised candidates are never allocated, whatever their score. */
  authorized: boolean;
  /** Rate-limit bucket (e.g. service slug). */
  bucket: string;
}

export interface AllocationConstraints {
  budgetUsd: number;
  /** Maximum allocations per bucket (service rate limits). */
  maxPerBucket?: Record<string, number>;
  defaultMaxPerBucket?: number;
  maxItems?: number;
}

export interface Allocation<T> {
  selected: Array<{ item: T; score: number; cost: number }>;
  skipped: Array<{ item: T; score: number; reason: string }>;
  budgetUsedUsd: number;
}

/** Greedy allocation by priority score, respecting budget, rate limits and authorisation. */
export function allocateDiscovery<T>(candidates: AllocationCandidate<T>[], c: AllocationConstraints): Allocation<T> {
  const scored = candidates
    .map((cand) => ({ cand, score: discoveryPriority(cand.priority) }))
    .sort((a, b) => b.score - a.score);
  const perBucket = new Map<string, number>();
  const selected: Allocation<T>["selected"] = [];
  const skipped: Allocation<T>["skipped"] = [];
  let used = 0;
  for (const { cand, score } of scored) {
    if (!cand.authorized) {
      skipped.push({ item: cand.item, score, reason: "not authorized" });
      continue;
    }
    if (c.maxItems !== undefined && selected.length >= c.maxItems) {
      skipped.push({ item: cand.item, score, reason: "max items reached" });
      continue;
    }
    const limit = c.maxPerBucket?.[cand.bucket] ?? c.defaultMaxPerBucket ?? Infinity;
    const count = perBucket.get(cand.bucket) ?? 0;
    if (count >= limit) {
      skipped.push({ item: cand.item, score, reason: `rate limit for ${cand.bucket}` });
      continue;
    }
    const cost = cand.priority.discoveryCost;
    if (used + cost > c.budgetUsd + 1e-12) {
      skipped.push({ item: cand.item, score, reason: "budget exhausted" });
      continue;
    }
    used += cost;
    perBucket.set(cand.bucket, count + 1);
    selected.push({ item: cand.item, score, cost });
  }
  return { selected, skipped, budgetUsedUsd: used };
}

/* ---------------------------------------------------------- route selection */

export interface StrategyEstimate<S extends string = string> {
  strategy: S;
  pSuccess: number;
  valueUsd: number;
  costUsd: number;
  latencyMs: number;
  /** Authorisation is a hard constraint: a non-permitted strategy is never selected. */
  permitted: boolean;
  reason?: string;
}

/** Utility = P(success) × Value − Cost − λ × Latency  (latency in seconds) */
export function strategyUtility(e: Pick<StrategyEstimate, "pSuccess" | "valueUsd" | "costUsd" | "latencyMs">, lambdaPerSecond: number): number {
  return e.pSuccess * e.valueUsd - e.costUsd - lambdaPerSecond * (e.latencyMs / 1000);
}

export interface RouteDecision<S extends string> {
  selected: (StrategyEstimate<S> & { utility: number }) | null;
  ranked: Array<StrategyEstimate<S> & { utility: number }>;
}

export function selectRoute<S extends string>(estimates: StrategyEstimate<S>[], lambdaPerSecond = 0.001, maxCostUsd?: number): RouteDecision<S> {
  const ranked = estimates
    .map((e) => ({ ...e, utility: strategyUtility(e, lambdaPerSecond) }))
    .sort((a, b) => b.utility - a.utility);
  const selected =
    ranked.find((e) => e.permitted && (maxCostUsd === undefined || e.costUsd <= maxCostUsd)) ?? null;
  return { selected, ranked };
}

/* --------------------------------------------------------- amortisation */

export interface AmortizationInputs {
  executions: number;
  rawAgentCostUsd: number;
  compiledExecutionCostUsd: number;
  discoveryCostUsd: number;
  maintenanceCostUsd: number;
}

export interface AmortizationResult {
  baselineCostUsd: number;
  compiledCostUsd: number;
  savingsUsd: number;
  /** Null when compiled execution is not cheaper than raw execution (no finite break-even). */
  breakEvenExecutions: number | null;
}

export function amortization(i: AmortizationInputs): AmortizationResult {
  const baselineCostUsd = i.executions * i.rawAgentCostUsd;
  const compiledCostUsd = i.discoveryCostUsd + i.maintenanceCostUsd + i.executions * i.compiledExecutionCostUsd;
  const perExecSaving = i.rawAgentCostUsd - i.compiledExecutionCostUsd;
  const breakEvenExecutions = perExecSaving > 0 ? (i.discoveryCostUsd + i.maintenanceCostUsd) / perExecSaving : null;
  return { baselineCostUsd, compiledCostUsd, savingsUsd: baselineCostUsd - compiledCostUsd, breakEvenExecutions };
}

/* ---------------------------------------------------------- scaling fit */

export interface PowerLawFit {
  status: "insufficient_data" | "fitted";
  minPoints: number;
  exponent?: number;
  coefficient?: number;
  r2?: number;
}

/**
 * Fit y = a·x^b by least squares in log-log space.
 * Refuses to fit (status "insufficient_data") with fewer than `minPoints` distinct positive points —
 * we do not fabricate a scaling law.
 */
export function fitPowerLaw(points: Array<{ x: number; y: number }>, minPoints = 8): PowerLawFit {
  const usable = points.filter((p) => p.x > 0 && p.y > 0 && Number.isFinite(p.x) && Number.isFinite(p.y));
  const distinctX = new Set(usable.map((p) => p.x)).size;
  if (usable.length < minPoints || distinctX < 3) return { status: "insufficient_data", minPoints };
  const xs = usable.map((p) => Math.log(p.x));
  const ys = usable.map((p) => Math.log(p.y));
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let k = 0; k < n; k++) {
    sxy += (xs[k]! - mx) * (ys[k]! - my);
    sxx += (xs[k]! - mx) ** 2;
    syy += (ys[k]! - my) ** 2;
  }
  if (sxx === 0) return { status: "insufficient_data", minPoints };
  const b = sxy / sxx;
  const a = Math.exp(my - b * mx);
  const r2 = syy === 0 ? 1 : (sxy * sxy) / (sxx * syy);
  return { status: "fitted", minPoints, exponent: b, coefficient: a, r2 };
}

/* ------------------------------------------------- operational confidence */

export interface ConfidencePolicy {
  /** Weight of the newest observation in the exponential moving average. */
  alpha: number;
  /** Consecutive structural failures before a workflow is disabled. */
  disableAfterConsecutiveFailures: number;
  /** Confidence below this disables the workflow. */
  disableBelowConfidence: number;
  /** Minimum production samples before confidence-based disabling applies. */
  minSamplesForConfidenceDisable: number;
}

export const DEFAULT_CONFIDENCE_POLICY: ConfidencePolicy = {
  alpha: 0.2,
  disableAfterConsecutiveFailures: 3,
  disableBelowConfidence: 0.2,
  minSamplesForConfidenceDisable: 10,
};

export function updateConfidence(current: number, outcome: "success" | "failure" | "unknown", policy = DEFAULT_CONFIDENCE_POLICY): number {
  const target = outcome === "success" ? 1 : outcome === "failure" ? 0 : current * 0.9;
  const next = current + policy.alpha * (target - current);
  return Math.min(1, Math.max(0, next));
}

export function shouldDisable(
  state: { consecutiveStructuralFailures: number; confidence: number; totalSamples: number },
  policy = DEFAULT_CONFIDENCE_POLICY,
): { disable: boolean; reason: string | null } {
  if (state.consecutiveStructuralFailures >= policy.disableAfterConsecutiveFailures) {
    return { disable: true, reason: `${state.consecutiveStructuralFailures} consecutive structural failures` };
  }
  if (state.totalSamples >= policy.minSamplesForConfidenceDisable && state.confidence < policy.disableBelowConfidence) {
    return { disable: true, reason: `confidence ${state.confidence.toFixed(2)} below ${policy.disableBelowConfidence}` };
  }
  return { disable: false, reason: null };
}
