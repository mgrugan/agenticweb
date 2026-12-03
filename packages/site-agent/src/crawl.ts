import { politeGet } from "./http.js";
import { robotsFor } from "./robots.js";

export interface FormMap {
  page: string;
  method: "GET" | "POST";
  action: string;
  inputs: Array<{ name: string; type: string }>;
  looksLikeSearch: boolean;
}

export interface PageMap {
  path: string;
  status: number;
  title: string;
  links: number;
}

export interface SiteMap {
  origin: string;
  crawledAt: string;
  robots: { found: boolean; summary: string; crawlDelaySec: number | null; sitemaps: string[] };
  pages: PageMap[];
  skippedByRobots: string[];
  forms: FormMap[];
  openSearch: string[];
  /** Machine-readable API descriptions found on the site. */
  apiSpecs: string[];
  llmsTxt: boolean;
  aiPlugin: string | null;
  /** Other sites this one links to (origins), for the crawl frontier. */
  external: string[];
}

const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag: string, name: string) => {
  const m = new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(tag);
  return m ? decode(m[2] ?? m[3] ?? m[4] ?? "") : null;
};

function parseForms(html: string, pageUrl: URL): FormMap[] {
  const forms: FormMap[] = [];
  for (const m of html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)) {
    const open = m[1]!;
    const body = m[2]!;
    const method = (attr(open, "method") ?? "get").toUpperCase() === "POST" ? "POST" : "GET";
    let action = pageUrl.pathname;
    try {
      action = new URL(attr(open, "action") || pageUrl.pathname, pageUrl).toString();
    } catch {
      /* keep page path */
    }
    const inputs: FormMap["inputs"] = [];
    for (const i of body.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
      const name = attr(i[2]!, "name");
      const type = i[1]!.toLowerCase() === "input" ? (attr(i[2]!, "type") ?? "text").toLowerCase() : i[1]!.toLowerCase();
      if (name && !["hidden", "submit", "button", "image", "reset"].includes(type)) inputs.push({ name, type });
    }
    const looksLikeSearch = method === "GET" && inputs.some((i) => i.type === "search" || /^(q|query|search|s|term|keywords?)$/i.test(i.name));
    forms.push({ page: pageUrl.pathname, method, action, inputs, looksLikeSearch });
  }
  return forms;
}

/** Map a site: robots.txt, a bounded breadth-first crawl of same-origin pages, forms, OpenSearch and API description probes. */
export async function mapSite(startUrl: string, opts: { maxPages?: number; probe?: boolean } = {}): Promise<SiteMap> {
  const origin = new URL(startUrl).origin;
  const robots = await robotsFor(origin);
  const map: SiteMap = {
    origin,
    crawledAt: new Date().toISOString(),
    robots: { found: robots.found, summary: robots.summary, crawlDelaySec: robots.crawlDelaySec, sitemaps: robots.sitemaps.slice(0, 5) },
    pages: [],
    skippedByRobots: [],
    forms: [],
    openSearch: [],
    apiSpecs: [],
    llmsTxt: false,
    aiPlugin: null,
    external: [],
  };
  const external = new Set<string>();
  const maxPages = opts.maxPages ?? 6;
  const queue: string[] = [new URL(startUrl).pathname || "/"];
  const seen = new Set(queue);

  while (queue.length && map.pages.length < maxPages) {
    const path = queue.shift()!;
    if (!robots.allows(path)) {
      map.skippedByRobots.push(path);
      continue;
    }
    let res;
    try {
      res = await politeGet(`${origin}${path}`, { accept: "text/html", maxBytes: 1_500_000 });
    } catch {
      map.pages.push({ path, status: 0, title: "", links: 0 });
      continue;
    }
    const html = typeof res.body === "string" ? res.body : res.text;
    const isHtml = (res.headers["content-type"] ?? "").includes("html");
    const title = isHtml ? decode((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "").replace(/\s+/g, " ").trim()).slice(0, 160) : "";
    let links = 0;
    if (isHtml && res.status === 200) {
      const pageUrl = new URL(res.url);
      map.forms.push(...parseForms(html, pageUrl));
      for (const l of html.matchAll(/<link\b([^>]*)>/gi)) {
        if (/opensearchdescription/i.test(attr(l[1]!, "type") ?? "")) {
          const href = attr(l[1]!, "href");
          if (href) map.openSearch.push(new URL(href, pageUrl).toString());
        }
      }
      for (const a of html.matchAll(/<a\b[^>]*\bhref\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
        const href = decode(a[2] ?? a[3] ?? "");
        let u: URL;
        try {
          u = new URL(href, pageUrl);
        } catch {
          continue;
        }
        links++;
        if (/(openapi|swagger)[^/]*\.(json|ya?ml)$/i.test(u.pathname)) map.apiSpecs.push(u.toString());
        if (u.origin !== origin && /^https:$/.test(u.protocol) && external.size < 200) external.add(u.origin);
        if (u.origin !== origin || /\.(png|jpe?g|gif|svg|pdf|zip|mp[34]|webp|css|js|ico|xml)$/i.test(u.pathname)) continue;
        const p = u.pathname;
        if (!seen.has(p) && seen.size < 500) {
          seen.add(p);
          queue.push(p);
        }
      }
    }
    map.pages.push({ path, status: res.status, title, links });
  }

  if (opts.probe !== false) {
    for (const p of ["/openapi.json", "/swagger.json", "/openapi.yaml", "/api/openapi.json", "/api/swagger.json", "/v1/openapi.json", "/.well-known/ai-plugin.json", "/llms.txt"]) {
      if (!robots.allows(p)) continue;
      try {
        const res = await politeGet(`${origin}${p}`, { maxBytes: 3_000_000, timeoutMs: 8000 });
        if (res.status !== 200) continue;
        if (p === "/llms.txt" && !/<html/i.test(res.text.slice(0, 200))) map.llmsTxt = true;
        if (p.endsWith("ai-plugin.json") && typeof res.body === "object" && res.body) {
          const apiUrl = (res.body as { api?: { url?: string } }).api?.url;
          if (apiUrl) {
            map.aiPlugin = apiUrl;
            map.apiSpecs.push(apiUrl);
          }
        }
        const isSpecPath = /(openapi|swagger)\.(json|yaml)$/.test(p);
        if (isSpecPath && typeof res.body === "object" && res.body && ("openapi" in res.body || "swagger" in res.body)) map.apiSpecs.push(`${origin}${p}`);
        if (isSpecPath && p.endsWith(".yaml") && /^\s*(openapi|swagger)\s*:/m.test(res.text.slice(0, 2000))) map.apiSpecs.push(`${origin}${p}`);
      } catch {
        /* probe is best effort */
      }
    }
  }
  map.external = [...external];
  map.openSearch = [...new Set(map.openSearch)];
  map.apiSpecs = [...new Set(map.apiSpecs)];
  return map;
}
