import { wilsonInterval } from "@iae/optimization-engine";
import type { ReliabilityDTO } from "@iae/shared-types";

/** Failure classes that are not the workflow's fault and are excluded from reliability. */
export const NON_WORKFLOW_FAILURES = ["validation", "policy", "budget", "rate_limited"];

export function reliability(successes: number, failures: number, unknown: number): ReliabilityDTO {
  const total = successes + failures + unknown;
  const w = wilsonInterval(successes, total);
  return { successes, failures, unknown, total, successRate: total > 0 ? successes / total : null, wilsonLower: w?.lower ?? null, wilsonUpper: w?.upper ?? null };
}

export const EMPTY_RELIABILITY: ReliabilityDTO = reliability(0, 0, 0);

export const iso = (d: Date | null | undefined): string | null => (d ? d.toISOString() : null);
