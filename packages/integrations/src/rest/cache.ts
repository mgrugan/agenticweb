import type { NetworkPolicy } from "@iae/policy-engine";
import type { Connector } from "../connector.js";
import { RestConnector } from "./connector.js";

export interface CachedServiceRef {
  id: string;
  slug: string;
  baseUrl: string;
  specUrl: string | null;
  allowedDomains: string[];
}

/**
 * Caches REST connectors built from a service's OpenAPI document. A cached connector is
 * refreshed when it expires or when a workflow needs an operation it does not know about
 * (e.g. right after a repaired workflow is activated).
 */
export class RestConnectorCache {
  private readonly entries = new Map<string, { at: number; connector: Connector; ops: Set<string> }>();
  constructor(
    private readonly opts: {
      privateHostAllowlist: string[];
      credentialHeaders: (orgId: string, serviceId: string) => Promise<Record<string, string>>;
      ttlMs?: number;
    },
  ) {}

  policyFor(s: CachedServiceRef): NetworkPolicy {
    return { allowedDomains: s.allowedDomains, privateHostAllowlist: this.opts.privateHostAllowlist };
  }

  async get(orgId: string, s: CachedServiceRef, requiredOps: string[] = []): Promise<Connector> {
    const key = `${orgId}:${s.id}`;
    const e = this.entries.get(key);
    const fresh = e && Date.now() - e.at < (this.opts.ttlMs ?? 30_000) && requiredOps.every((o) => e.ops.has(o));
    if (fresh) return e.connector;
    if (!s.specUrl) throw new Error(`service ${s.slug} has no specification URL`);
    const connector = await RestConnector.fromSpecUrl({
      id: s.slug,
      baseUrl: s.baseUrl,
      policy: this.policyFor(s),
      specUrl: s.specUrl,
      credentialHeaders: () => this.opts.credentialHeaders(orgId, s.id),
    });
    const ops = new Set((await connector.listOperations()).map((o) => o.operationId));
    // Entries are only reused while fresh, so expired ones are dropped: a library of hundreds of thousands of
    // sites would otherwise leave one connector per site ever called in memory.
    if (this.entries.size >= 200) {
      const cutoff = Date.now() - (this.opts.ttlMs ?? 30_000);
      for (const [k, v] of this.entries) if (v.at < cutoff) this.entries.delete(k);
    }
    this.entries.set(key, { at: Date.now(), connector, ops });
    return connector;
  }

  invalidate(orgId?: string): void {
    if (!orgId) this.entries.clear();
    else for (const k of this.entries.keys()) if (k.startsWith(`${orgId}:`)) this.entries.delete(k);
  }
}
