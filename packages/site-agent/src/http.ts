import { guardedFetch, type GuardedResponse } from "@iae/policy-engine";
import { USER_AGENT } from "@iae/integrations";

/**
 * Polite HTTP for the site agent:
 *  - identifies itself with a clear user agent,
 *  - SSRF-guarded (public hosts only, redirects re-checked),
 *  - one request per host at a time, then waits the host's crawl delay (min 1s) before the next,
 *  - hard timeouts and response size caps.
 */
const chains = new Map<string, Promise<void>>();
const hostDelayMs = new Map<string, number>();

/** Per-host spacing. Floor is 1s for sites we crawl; static file CDNs (spec directories) may use a lower floor. */
export function setHostDelay(host: string, ms: number, floorMs = 1000) {
  hostDelayMs.set(host, Math.min(Math.max(ms, floorMs), 10_000));
}

async function withHostTurn<T>(host: string, fn: () => Promise<T>): Promise<T> {
  const prev = chains.get(host) ?? Promise.resolve();
  let done!: () => void;
  const mine = new Promise<void>((r) => (done = r));
  chains.set(host, prev.then(() => mine));
  await prev;
  try {
    return await fn();
  } finally {
    setTimeout(done, hostDelayMs.get(host) ?? 1000);
  }
}

export interface GetOptions {
  accept?: string;
  timeoutMs?: number;
  maxBytes?: number;
}

export function politeGet(url: string, opts: GetOptions = {}): Promise<GuardedResponse> {
  const host = new URL(url).hostname;
  // Hard deadline: a response body that stalls must not hold up every later request to the same host.
  const deadline = (opts.timeoutMs ?? 12_000) + 8_000;
  return withHostTurn(host, () =>
    withDeadline(deadline, guardedFetch(
      url,
      { allowedDomains: [host], maxResponseBytes: opts.maxBytes ?? 2_000_000, allowedProtocols: ["https:", "http:"] },
      { method: "GET", headers: { "user-agent": USER_AGENT, accept: opts.accept ?? "application/json, text/html;q=0.9, */*;q=0.5" }, timeoutMs: opts.timeoutMs ?? 12_000 },
    )),
  );
}

function withDeadline<T>(ms: number, work: Promise<T>): Promise<T> {
  let timer!: NodeJS.Timeout;
  const late = new Promise<never>((_, reject) => (timer = setTimeout(() => reject(new Error(`no answer within ${Math.round(ms / 1000)}s`)), ms)));
  return Promise.race([work, late]).finally(() => clearTimeout(timer));
}

/** Run tasks with a concurrency limit. */
export async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T, i: number) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      for (;;) {
        const i = next++;
        if (i >= items.length) return;
        out[i] = await fn(items[i]!, i);
      }
    }),
  );
  return out;
}
