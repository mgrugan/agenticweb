/**
 * Malware and phishing domain check, answered from memory in microseconds.
 *
 * Two public threat feeds (≈1.4M domains) are downloaded once a day. Instead of keeping 1.4M strings (~150 MB of
 * JavaScript objects), each domain is reduced to a 64-bit fingerprint and stored in one sorted BigUint64Array:
 * 8 bytes × n ≈ 11 MB. A lookup hashes the domain and each parent ("a.b.evil.com" → "b.evil.com" → "evil.com")
 * and binary-searches the array: O(L · log₂ n) ≈ 4 × 21 = 84 comparisons for a typical host.
 *
 * Fingerprints can collide: the chance that an unlisted domain matches some listed fingerprint is about
 * n / 2⁶⁴ ≈ 1.4×10⁶ / 1.8×10¹⁹ ≈ 8×10⁻¹⁴ per lookup, i.e. one false alarm in ~13 trillion checks.
 */

const FEEDS = [
  { id: "hagezi-tif", name: "HaGeZi Threat Intelligence Feeds", url: "https://raw.githubusercontent.com/hagezi/dns-blocklists/main/wildcard/tif-onlydomains.txt" },
  { id: "phishing-database", name: "Phishing.Database (active domains)", url: "https://raw.githubusercontent.com/mitchellkrogza/Phishing.Database/master/phishing-domains-ACTIVE.txt" },
] as const;

const REFRESH_MS = 24 * 60 * 60_000;
const MASK = (1n << 64n) - 1n;
const FNV_OFFSET = 0xcbf29ce484222325n;
const FNV_PRIME = 0x100000001b3n;

/** 64-bit FNV-1a over the domain's characters. */
export function fingerprint(domain: string): bigint {
  let h = FNV_OFFSET;
  for (let i = 0; i < domain.length; i++) h = ((h ^ BigInt(domain.charCodeAt(i) & 0xff)) * FNV_PRIME) & MASK;
  return h;
}

/** Sorted, de-duplicated fingerprints of every domain in a newline-separated list. */
export function buildIndex(text: string): BigUint64Array {
  let arr = new BigUint64Array(1 << 16);
  let n = 0;
  let start = 0;
  while (start < text.length) {
    let end = text.indexOf("\n", start);
    if (end === -1) end = text.length;
    let d = text.slice(start, end).trim().toLowerCase();
    start = end + 1;
    if (!d || d.startsWith("#") || d.startsWith("!")) continue;
    if (d.startsWith("*.")) d = d.slice(2);
    if (n === arr.length) {
      const bigger = new BigUint64Array(arr.length * 2);
      bigger.set(arr);
      arr = bigger;
    }
    arr[n++] = fingerprint(d);
  }
  const sorted = arr.subarray(0, n).sort();
  // De-duplicate in place.
  let w = 0;
  for (let i = 0; i < sorted.length; i++) if (i === 0 || sorted[i] !== sorted[w - 1]) sorted[w++] = sorted[i]!;
  return sorted.slice(0, w);
}

export function contains(index: BigUint64Array, fp: bigint): boolean {
  let lo = 0;
  let hi = index.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const v = index[mid]!;
    if (v === fp) return true;
    if (v < fp) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}

/** "https://Login.Evil.com:443/x" → "login.evil.com". Null if it isn't a plausible domain. */
export function normaliseDomain(input: string): string | null {
  let s = input.trim().toLowerCase();
  if (!s) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//.test(s)) s = `http://${s}`;
  try {
    const host = new URL(s).hostname.replace(/\.$/, "").replace(/^www\./, "");
    return /^(?=.{3,253}$)([a-z0-9-]{1,63}\.)+[a-z0-9-]{2,63}$/.test(host) ? host : null;
  } catch {
    return null;
  }
}

type Loaded = { at: number; lists: Array<{ id: string; name: string; size: number; index: BigUint64Array }> };
let state: Loaded | null = null;
let loading: Promise<Loaded> | null = null;

async function load(): Promise<Loaded> {
  const lists: Loaded["lists"] = [];
  for (const f of FEEDS) {
    try {
      const res = await fetch(f.url, { headers: { "user-agent": "ActionEngineBot/0.1 (automated agent; respects robots.txt)" }, signal: AbortSignal.timeout(120_000) });
      if (!res.ok) continue;
      const index = buildIndex(await res.text());
      lists.push({ id: f.id, name: f.name, size: index.length, index });
    } catch {
      /* keep going with the other feed */
    }
  }
  if (!lists.length) throw new Error("threat feeds unavailable");
  return { at: Date.now(), lists };
}

/** The loaded lists; refreshed in the background once a day (the previous copy keeps answering meanwhile). */
export async function threatLists(): Promise<Loaded> {
  if (state && Date.now() - state.at < REFRESH_MS) return state;
  if (!loading)
    loading = load()
      .then((s) => (state = s))
      .finally(() => (loading = null));
  return state ?? loading;
}

export async function checkDomain(input: string) {
  const domain = normaliseDomain(input);
  if (!domain) return null;
  const { at, lists } = await threatLists();
  const labels = domain.split(".");
  const candidates = labels.slice(0, -1).map((_, i) => labels.slice(i).join("."));
  const matches: Array<{ list: string; matched: string }> = [];
  for (const l of lists) {
    const hit = candidates.find((c) => contains(l.index, fingerprint(c)));
    if (hit) matches.push({ list: l.name, matched: hit });
  }
  return {
    domain,
    listed: matches.length > 0,
    verdict: matches.length ? "malicious" : "not listed",
    matches,
    note: matches.length
      ? "This domain (or a parent domain) is on a public malware or phishing blocklist. Do not visit it or enter any details."
      : "Not on the malware or phishing blocklists checked. That does not prove a site is safe; it only means it isn't a known threat.",
    lists: lists.map((l) => ({ name: l.name, domains: l.size })),
    listsUpdatedAt: new Date(at).toISOString(),
  };
}
