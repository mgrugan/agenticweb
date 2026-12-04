import { lookup } from "node:dns/promises";
import net from "node:net";

/**
 * SSRF protection. Every outbound request made by discovery or execution goes through
 * `checkUrl` / `guardedFetch`, which:
 *  - only allows http(s)
 *  - requires the host to be on the service's domain allowlist
 *  - resolves DNS and rejects private, loopback, link-local, multicast and metadata addresses
 *    unless the exact host:port is in the operator-controlled `privateHostAllowlist`
 *    (used for local deterministic test services)
 *  - never follows redirects automatically (each hop is re-validated)
 */

export interface NetworkPolicy {
  allowedDomains: string[];
  privateHostAllowlist?: string[];
  allowedProtocols?: string[];
  maxResponseBytes?: number;
  resolver?: (host: string) => Promise<string[]>;
}

export class PolicyViolationError extends Error {
  readonly code = "POLICY_VIOLATION";
  constructor(message: string) {
    super(message);
    this.name = "PolicyViolationError";
  }
}

const V4_BLOCKS: Array<[string, number]> = [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4],
];

function v4ToInt(ip: string): number {
  return ip.split(".").reduce((acc, oct) => (acc << 8) + Number(oct), 0) >>> 0;
}

export function isPrivateAddress(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const n = v4ToInt(ip);
    return V4_BLOCKS.some(([base, bits]) => {
      const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
      return (n & mask) === (v4ToInt(base) & mask);
    });
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === "::" || lower === "::1") return true;
    const mapped = lower.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return isPrivateAddress(mapped[1]!);
    if (/^f[cd]/.test(lower)) return true; // unique local fc00::/7
    if (/^fe[89ab]/.test(lower)) return true; // link-local fe80::/10
    if (/^ff/.test(lower)) return true; // multicast
    if (lower.startsWith("64:ff9b:")) return true; // NAT64 may map to private v4
    return false;
  }
  return true; // not an IP: treat as unsafe
}

export function hostMatchesDomain(host: string, domain: string): boolean {
  const h = host.toLowerCase().replace(/\.$/, "");
  const d = domain.toLowerCase().replace(/^\*\./, "").replace(/\.$/, "");
  return h === d || h.endsWith(`.${d}`);
}

async function defaultResolver(host: string): Promise<string[]> {
  if (net.isIP(host)) return [host];
  const res = await lookup(host, { all: true, verbatim: true });
  return res.map((r) => r.address);
}

export interface UrlCheckResult {
  allowed: boolean;
  reason: string;
  url?: URL;
  addresses?: string[];
}

export async function checkUrl(raw: string, policy: NetworkPolicy): Promise<UrlCheckResult> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return { allowed: false, reason: "invalid URL" };
  }
  const protocols = policy.allowedProtocols ?? ["http:", "https:"];
  if (!protocols.includes(url.protocol)) return { allowed: false, reason: `protocol ${url.protocol} not allowed` };
  if (url.username || url.password) return { allowed: false, reason: "credentials in URL are not allowed" };
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const hostPort = `${host}:${url.port || (url.protocol === "https:" ? "443" : "80")}`;
  // Every request (and every redirect hop) must be on the service's own domain allowlist. The private-host
  // allowlist only lifts the private-address block for a host the service itself declares; it never lets a
  // request (or a redirect) reach a host the service did not name.
  if (!policy.allowedDomains.some((d) => hostMatchesDomain(host, d))) {
    return { allowed: false, reason: `host ${host} is not on the service allowlist` };
  }
  const explicitPrivate = (policy.privateHostAllowlist ?? []).some((h) => h.toLowerCase() === hostPort.toLowerCase());
  let addresses: string[];
  try {
    addresses = await (policy.resolver ?? defaultResolver)(host);
  } catch {
    return { allowed: false, reason: `could not resolve ${host}` };
  }
  if (addresses.length === 0) return { allowed: false, reason: `no addresses for ${host}` };
  if (!explicitPrivate) {
    const priv = addresses.find((a) => isPrivateAddress(a));
    if (priv) return { allowed: false, reason: `host ${host} resolves to private address ${priv}` };
  }
  return { allowed: true, reason: explicitPrivate ? "explicitly allowlisted private host" : "allowed", url, addresses };
}

export interface GuardedFetchOptions extends Omit<RequestInit, "redirect" | "signal"> {
  timeoutMs?: number;
  signal?: AbortSignal;
  maxRedirects?: number;
}

export interface GuardedResponse {
  status: number;
  headers: Record<string, string>;
  body: unknown;
  text: string;
  url: string;
  latencyMs: number;
}

/** fetch() with SSRF policy checks, manual redirect validation, timeouts and a response size cap. */
export async function guardedFetch(rawUrl: string, policy: NetworkPolicy, opts: GuardedFetchOptions = {}): Promise<GuardedResponse> {
  const started = Date.now();
  const maxBytes = policy.maxResponseBytes ?? 2_000_000;
  let current = rawUrl;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error("timeout")), opts.timeoutMs ?? 10_000);
  const onAbort = () => controller.abort(opts.signal?.reason);
  opts.signal?.addEventListener("abort", onAbort, { once: true });
  try {
    for (let hop = 0; hop <= (opts.maxRedirects ?? 3); hop++) {
      const check = await checkUrl(current, policy);
      if (!check.allowed) throw new PolicyViolationError(check.reason);
      const { timeoutMs: _t, maxRedirects: _m, signal: _s, ...init } = opts;
      const res = await fetch(current, { ...init, redirect: "manual", signal: controller.signal });
      if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
        current = new URL(res.headers.get("location")!, current).toString();
        continue;
      }
      const reader = res.body?.getReader();
      const chunks: Uint8Array[] = [];
      let size = 0;
      if (reader) {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > maxBytes) {
            await reader.cancel();
            throw new PolicyViolationError(`response exceeds ${maxBytes} bytes`);
          }
          chunks.push(value);
        }
      }
      const text = Buffer.concat(chunks).toString("utf8");
      let body: unknown = text;
      if ((res.headers.get("content-type") ?? "").includes("json") && text.length > 0) {
        try {
          body = JSON.parse(text);
        } catch {
          body = text;
        }
      }
      const headers: Record<string, string> = {};
      res.headers.forEach((v, k) => (headers[k] = v));
      return { status: res.status, headers, body, text, url: current, latencyMs: Date.now() - started };
    }
    throw new PolicyViolationError("too many redirects");
  } finally {
    clearTimeout(timer);
    opts.signal?.removeEventListener("abort", onAbort);
  }
}
