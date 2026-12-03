import type { ExecutionEnvironment, SideEffect } from "@iae/shared-types";

export interface PermissionGrant {
  agentId: string | null; // null = applies to every agent in the org
  actionPattern: string;
  effect: "allow" | "deny" | "require_approval";
  environment: "sandbox" | "production" | "any";
}

/** Glob match on dotted action keys: `*` matches one segment, `**` matches any suffix. */
export function matchActionPattern(pattern: string, key: string): boolean {
  if (pattern === "*" || pattern === "**") return true;
  const p = pattern.split(".");
  const k = key.split(".");
  for (let i = 0; i < p.length; i++) {
    if (p[i] === "**") return true;
    if (i >= k.length) return false;
    if (p[i] !== "*" && p[i] !== k[i]) return false;
  }
  return p.length === k.length;
}

export type PermissionDecision =
  | { effect: "allow"; grant: PermissionGrant }
  | { effect: "deny"; reason: string }
  | { effect: "require_approval"; reason: string };

/**
 * Evaluate grants for an agent. Deny-by-default; explicit deny beats require_approval beats allow.
 */
export function evaluatePermissions(
  grants: PermissionGrant[],
  req: { agentId: string | null; actionKey: string; environment: ExecutionEnvironment },
): PermissionDecision {
  const applicable = grants.filter(
    (g) =>
      (g.agentId === null || g.agentId === req.agentId) &&
      (g.environment === "any" || g.environment === req.environment) &&
      matchActionPattern(g.actionPattern, req.actionKey),
  );
  const deny = applicable.find((g) => g.effect === "deny");
  if (deny) return { effect: "deny", reason: `denied by grant ${deny.actionPattern}` };
  const approval = applicable.find((g) => g.effect === "require_approval");
  if (approval) return { effect: "require_approval", reason: `grant ${approval.actionPattern} requires human approval` };
  const allow = applicable.find((g) => g.effect === "allow");
  if (allow) return { effect: "allow", grant: allow };
  return { effect: "deny", reason: "no grant permits this action (deny by default)" };
}

/** Sensitive operations always need a human in production, regardless of grants. */
export function requiresHumanApproval(sideEffect: SideEffect, environment: ExecutionEnvironment): boolean {
  return sideEffect === "write_irreversible" && environment === "production";
}

/**
 * Autonomous discovery safety: irreversible operations are never executed during discovery;
 * reversible writes only in sandbox mode against a sandboxed service.
 */
export function discoveryExecutionAllowed(
  sideEffect: SideEffect,
  mode: "read_only" | "sandbox",
  serviceIsSandbox: boolean,
): { allowed: boolean; reason: string } {
  if (sideEffect === "write_irreversible") return { allowed: false, reason: "irreversible operations are never executed during autonomous discovery" };
  if (sideEffect === "write_reversible") {
    if (mode !== "sandbox") return { allowed: false, reason: "write operations require sandbox discovery mode" };
    if (!serviceIsSandbox) return { allowed: false, reason: "write operations are only tested against sandbox services" };
  }
  return { allowed: true, reason: "allowed" };
}
