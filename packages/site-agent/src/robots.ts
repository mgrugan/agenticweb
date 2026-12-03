import { politeGet, setHostDelay } from "./http.js";

/** Minimal robots.txt support (RFC 9309): groups for our agent or `*`, Allow/Disallow with longest match, Crawl-delay. */
export interface Robots {
  found: boolean;
  allows: (path: string) => boolean;
  crawlDelaySec: number | null;
  sitemaps: string[];
  summary: string;
}

const AGENT_TOKEN = "actionenginebot";

interface Rule {
  allow: boolean;
  pattern: string;
}

function toRegex(pattern: string): RegExp {
  const anchored = pattern.endsWith("$");
  const body = (anchored ? pattern.slice(0, -1) : pattern).replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${body}${anchored ? "$" : ""}`);
}

export function parseRobots(text: string): Omit<Robots, "found"> {
  const lines = text.split(/\r?\n/).map((l) => l.replace(/#.*/, "").trim());
  const groups: Array<{ agents: string[]; rules: Rule[]; delay: number | null }> = [];
  const sitemaps: string[] = [];
  let current: (typeof groups)[number] | null = null;
  let lastWasAgent = false;
  for (const line of lines) {
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    const key = m[1]!.toLowerCase();
    const value = m[2]!.trim();
    if (key === "user-agent") {
      if (!current || !lastWasAgent) {
        current = { agents: [], rules: [], delay: null };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if (key === "sitemap") sitemaps.push(value);
    else if (!current) continue;
    else if (key === "allow" || key === "disallow") {
      if (value) current.rules.push({ allow: key === "allow", pattern: value });
      else if (key === "disallow") current.rules.push({ allow: true, pattern: "/" }); // "Disallow:" (empty) = allow all
    } else if (key === "crawl-delay") current.delay = Number(value) || null;
  }
  const mine = groups.filter((g) => g.agents.some((a) => a !== "*" && AGENT_TOKEN.includes(a.replace(/\/.*/, ""))));
  const chosen = mine.length ? mine : groups.filter((g) => g.agents.includes("*"));
  const rules = chosen.flatMap((g) => g.rules).map((r) => ({ ...r, re: toRegex(r.pattern) }));
  const delay = chosen.map((g) => g.delay).find((d) => d !== null) ?? null;
  const allows = (path: string) => {
    let best: { allow: boolean; len: number } | null = null;
    for (const r of rules) {
      if (r.re.test(path) && (!best || r.pattern.length > best.len || (r.pattern.length === best.len && r.allow))) best = { allow: r.allow, len: r.pattern.length };
    }
    return best ? best.allow : true;
  };
  const blockedAll = !allows("/") && !allows("/a");
  return {
    allows,
    crawlDelaySec: delay,
    sitemaps,
    summary: chosen.length === 0 ? "no rules for us (allowed)" : blockedAll ? "blocks automated agents" : `${rules.length} rules apply${delay ? `, crawl delay ${delay}s` : ""}`,
  };
}

const cache = new Map<string, Promise<Robots>>();

/** Fetch and parse robots.txt for an origin. Missing (404) = allowed; server errors = treat as disallowed (RFC 9309 §2.3.1.4). */
export function robotsFor(origin: string): Promise<Robots> {
  const key = new URL(origin).origin;
  let p = cache.get(key);
  if (!p) {
    p = (async (): Promise<Robots> => {
      try {
        const res = await politeGet(`${key}/robots.txt`, { accept: "text/plain", timeoutMs: 8000, maxBytes: 500_000 });
        if (res.status >= 400 && res.status < 500) return { found: false, allows: () => true, crawlDelaySec: null, sitemaps: [], summary: "no robots.txt (allowed)" };
        if (res.status !== 200) return { found: false, allows: () => false, crawlDelaySec: null, sitemaps: [], summary: `robots.txt unavailable (HTTP ${res.status}); not crawling` };
        const parsed = parseRobots(res.text);
        if (parsed.crawlDelaySec) setHostDelay(new URL(key).hostname, parsed.crawlDelaySec * 1000);
        return { found: true, ...parsed };
      } catch (e) {
        return { found: false, allows: () => false, crawlDelaySec: null, sitemaps: [], summary: `robots.txt unreachable (${(e as Error).message.slice(0, 60)}); not crawling` };
      }
    })();
    cache.set(key, p);
  }
  return p;
}
