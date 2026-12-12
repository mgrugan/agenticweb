import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Packed skills. Sites that share one interface (for example the thousands of institution websites that
 * all expose the same search and news endpoints) differ only in a handful of fields, so the library keeps
 * them as one line each in `skills/_packed/<kind>.jsonl` plus one shared template, instead of three files
 * per site. Unpacking a line gives exactly the openapi.json the site agent wrote when it tested the site.
 */
export interface PackedSite {
  /** slug */ s: string;
  /** name */ n: string;
  /** category */ c: string;
  /** origin, e.g. https://www.example.org */ o: string;
  /** place shown after the name, or "" */ p: string;
  /** example search word */ w: string;
  /** robots.txt summary */ r: string;
  /** when it was tested */ t: string;
  /** action key stem */ k: string;
  /** operationIds that passed the live test */ a: string[];
  /** description version (the day it was written), when it differs from the template's */ v?: string;
  /** news-feed sites only: the feed's address on the site, e.g. /feed/ or /news/rss.xml */ f?: string;
}

/** The shared interfaces. A line with a feed address is a news-feed site; every other line is a site-search (WordPress) one. */
export const PACKED_KINDS = ["wordpress", "feed"] as const;
export type PackedKind = (typeof PACKED_KINDS)[number];
export const packedKind = (e: PackedSite): PackedKind => (e.f ? "feed" : "wordpress");

export const PACKED_DIR = "_packed";
const TOKENS = ["full", "name", "origin", "slug", "stem", "category", "word"] as const;
type Vars = Record<(typeof TOKENS)[number], string>;

export const packedVars = (e: PackedSite): Vars => ({ full: e.p ? `${e.n} (${e.p})` : e.n, name: e.n, origin: e.o, slug: e.s, stem: e.k, category: e.c, word: e.w });

/** Replace site-specific text with {{tokens}} (longest value first, so a name inside a longer string is not split). */
export function toTemplate(openapi: unknown, e: PackedSite): unknown {
  const vars = Object.entries(packedVars(e)).filter(([k, v]) => v && k !== "word" && k !== "category").sort((a, b) => b[1].length - a[1].length);
  const walk = (v: unknown, key?: string): unknown => {
    if (typeof v === "string") {
      if ((key === "example" || key === "default") && e.w && v === e.w) return "{{word}}";
      if (key === "x-action-key" && v.startsWith(`${e.c}.`)) v = `{{category}}.${v.slice(e.c.length + 1)}`;
      let out = v as string;
      for (const [k, val] of vars) out = out.split(val).join(`{{${k}}}`);
      return out;
    }
    if (Array.isArray(v)) return v.map((x) => walk(x));
    // A feed's address is the one path of its description.
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [key === "paths" && e.f && k === e.f ? "{{feed}}" : k, walk(x, k)]));
    return v;
  };
  return walk(openapi);
}

/** Rebuild a site's openapi.json from the shared template. */
export function fromTemplate(template: unknown, e: PackedSite): unknown {
  const vars = packedVars(e);
  const fill = (v: unknown, key?: string): unknown => {
    if (typeof v === "string") {
      const out = v.replace(/\{\{(\w+)\}\}/g, (m, k: string) => (k in vars ? vars[k as keyof Vars] : m));
      // The site agent shortens long summaries to 80 characters; do the same so the result is identical.
      return key === "summary" && out.length > 80 ? `${out.slice(0, 77)}…` : out;
    }
    if (Array.isArray(v)) return v.map((x) => fill(x));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [key === "paths" && k === "{{feed}}" && e.f ? e.f : k, fill(x, k)]));
    return v;
  };
  const doc = fill(template) as { info?: { version?: string }; paths?: Record<string, Record<string, { operationId?: string }>> };
  if (e.v && doc.info) doc.info.version = e.v;
  // Keep only the operations that passed this site's live test.
  for (const [path, methods] of Object.entries(doc.paths ?? {})) {
    for (const [m, op] of Object.entries(methods)) if (op && typeof op === "object" && op.operationId && !e.a.includes(op.operationId)) delete methods[m];
    if (!Object.keys(methods).length) delete doc.paths![path];
  }
  return doc;
}

/** Most lines one library file holds. A kind with more sites continues in `<kind>-2.jsonl`, `<kind>-3.jsonl`, … so no file grows past what the code host accepts. */
export const PACKED_PART_LINES = 100_000;
export const packedPartName = (kind: string, n: number): string => (n <= 1 ? `${kind}.jsonl` : `${kind}-${n}.jsonl`);

/** The files of one kind, in order: `<kind>.jsonl`, then its numbered continuations. */
export function packedFiles(dir: string, kind: string): string[] {
  const at = join(dir, PACKED_DIR);
  if (!existsSync(at)) return [];
  const numbered = readdirSync(at).flatMap((f) => {
    if (f === `${kind}.jsonl`) return [{ f, n: 1 }];
    const m = f.startsWith(`${kind}-`) ? /^-([1-9]\d{0,5})\.jsonl$/.exec(f.slice(kind.length)) : null;
    return m ? [{ f, n: Number(m[1]) }] : [];
  });
  return numbered.sort((a, b) => a.n - b.n).map((x) => x.f);
}

/** One packed site. Its line stays as bytes inside the file it came from and is parsed when read: with a very large library that keeps memory low. */
class PackedEntry {
  constructor(
    readonly kind: string,
    readonly file: string,
    private readonly data: Buffer,
    private readonly from: number,
    private readonly to: number,
  ) {}
  get site(): PackedSite {
    return JSON.parse(this.data.toString("utf8", this.from, this.to)) as PackedSite;
  }
}
type PackedLibrary = { sites: Map<string, { kind: string; file: string; site: PackedSite }>; templates: Map<string, unknown> };

const cache = new Map<string, PackedLibrary>();

/** Every packed site in a skill library, keyed by slug. */
export function loadPacked(dir: string): PackedLibrary {
  const hit = cache.get(dir);
  if (hit) return hit;
  const sites: PackedLibrary["sites"] = new Map();
  const templates = new Map<string, unknown>();
  for (const kind of PACKED_KINDS) {
    const tpl = join(dir, PACKED_DIR, `${kind}.openapi.json`);
    const files = packedFiles(dir, kind);
    if (!files.length || !existsSync(tpl)) continue;
    templates.set(kind, JSON.parse(readFileSync(tpl, "utf8")));
    for (const file of files) {
      const data = readFileSync(join(dir, PACKED_DIR, file));
      for (let at = 0; at < data.length; ) {
        let end = data.indexOf(10, at);
        if (end < 0) end = data.length;
        if (end > at) {
          // The slug is the first field of a line; only an unusual line is parsed in full to find it.
          const head = data.toString("utf8", at, Math.min(end, at + 100));
          const slug = /^\{"s":"([^"\\]+)"/.exec(head)?.[1] ?? (JSON.parse(data.toString("utf8", at, end)) as PackedSite).s;
          sites.set(slug, new PackedEntry(kind, file, data, at, end));
        }
        at = end + 1;
      }
    }
  }
  const out = { sites, templates };
  cache.set(dir, out);
  return out;
}

export function clearPackedCache(): void {
  cache.clear();
}

/** The spec of a packed site, or null if the slug is not packed. */
export function packedSpec(dir: string, slug: string): unknown | null {
  const { sites, templates } = loadPacked(dir);
  const hit = sites.get(slug);
  return hit ? fromTemplate(templates.get(hit.kind), hit.site) : null;
}

export const packedApiBase = (kind: string, e: PackedSite): string => (kind === "wordpress" ? `${e.o}/wp-json/wp/v2` : e.o);
