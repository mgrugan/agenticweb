import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mapLimit, politeGet } from "./http.js";
import { robotsFor } from "./robots.js";

/**
 * Official US government and university websites that run WordPress expose the same public, read-only search
 * interface (the WordPress REST API). This finds them, starting from two public lists of verified institutions:
 * the .gov registry published by CISA (federal, state, county, city and tribal domains) and a public list of
 * US university domains. A site is kept only if its robots.txt allows the interface and it answers with posts.
 */
export interface WordpressSeed {
  origin: string;
  slug: string;
  name: string;
  category: string;
  place: string;
  word: string;
}

export const WORDPRESS_SEEDS = join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "wordpress.json");
const GOV_LIST = "https://raw.githubusercontent.com/cisagov/dotgov-data/main/current-full.csv";
const EDU_LIST = "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json";
const PROBE = "/wp-json/wp/v2/posts?per_page=1&_fields=id,title";

export function readWordpressSeeds(): WordpressSeed[] {
  return existsSync(WORDPRESS_SEEDS) ? (JSON.parse(readFileSync(WORDPRESS_SEEDS, "utf8")) as WordpressSeed[]) : [];
}

function csvRow(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let quoted = false;
  for (const ch of line) {
    if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
}

interface Institution {
  domain: string;
  name: string;
  category: string;
  /** Slug prefix: which official list the institution comes from. */
  prefix: string;
  place: string;
}

// Other official lists, prepared once into seeds/us-institutions.tsv: school districts, museums and insured banks.
const KINDS: Record<string, { prefix: string; category: string }> = {
  k12: { prefix: "usk12", category: "education" },
  mus: { prefix: "usmuseum", category: "places" },
  bank: { prefix: "usbank", category: "finance" },
};
const LISTED = join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "us-institutions.tsv");

async function institutions(): Promise<Institution[]> {
  const out: Institution[] = [];
  const gov = await politeGet(GOV_LIST, { timeoutMs: 30_000, maxBytes: 8_000_000, accept: "text/plain" });
  for (const line of gov.text.split(/\r?\n/).slice(1)) {
    // Columns: domain, type, organisation, suborganisation, city, state (the contact column is not read or stored).
    const [domain, , org, sub, city, state] = csvRow(line);
    if (!domain || !org) continue;
    out.push({ domain: domain.toLowerCase(), name: (sub && sub !== org ? `${org}: ${sub}` : org).slice(0, 80), category: "government", prefix: "usgov", place: [city, state].filter(Boolean).join(", ") });
  }
  const edu = await politeGet(EDU_LIST, { timeoutMs: 30_000, maxBytes: 8_000_000 });
  for (const u of edu.body as Array<{ name: string; alpha_two_code: string; domains: string[]; "state-province": string | null }>) {
    if (u.alpha_two_code !== "US" || !u.domains?.[0] || !/\.edu$/.test(u.domains[0])) continue;
    out.push({ domain: u.domains[0].toLowerCase(), name: u.name.slice(0, 80), category: "education", prefix: "usedu", place: u["state-province"] ?? "" });
  }
  if (existsSync(LISTED)) {
    for (const line of readFileSync(LISTED, "utf8").split("\n")) {
      const [kind, domain, name, place] = line.split("\t");
      const k = KINDS[kind ?? ""];
      if (!k || !domain || !name) continue;
      out.push({ domain, name, category: k.category, prefix: k.prefix, place: place ?? "" });
    }
  }
  const first = new Map<string, Institution>();
  for (const i of out) if (!first.has(i.domain)) first.set(i.domain, i);
  return [...first.values()];
}

const keyword = (title: string) =>
  title
    .replace(/&[#a-z0-9]+;/gi, " ")
    .split(/[^A-Za-z]+/)
    .filter((w) => w.length >= 5)
    .sort((a, b) => b.length - a.length)[0]
    ?.toLowerCase() ?? "";

async function probe(i: Institution): Promise<WordpressSeed | null> {
  for (const host of [`www.${i.domain}`, i.domain]) {
    const origin = `https://${host}`;
    const robots = await robotsFor(origin).catch(() => null);
    if (!robots || !robots.allows("/wp-json/wp/v2/posts")) continue;
    const res = await politeGet(`${origin}${PROBE}`, { timeoutMs: 10_000, maxBytes: 600_000 }).catch(() => null);
    const first = Array.isArray(res?.body) ? (res!.body as Array<{ id?: number; title?: { rendered?: string } }>)[0] : null;
    if (!res || res.status !== 200 || !first?.id || typeof first.title?.rendered !== "string") continue;
    const word = keyword(first.title.rendered);
    if (!word) return null;
    return { origin, slug: `${i.prefix}-${i.domain.replace(/\.(gov|edu|org|com|net|us)$/, "").replace(/[^a-z0-9]+/g, "-")}`.slice(0, 60).replace(/-+$/, ""), name: i.name, category: i.category, place: i.place, word };
  }
  return null;
}

/** Check a slice of the institution lists (a different slice each day; --slice 0 checks everything). */
export async function discoverWordpress(opts: { slice: number; offset?: number; concurrency: number; stopAt?: number }): Promise<{ checked: number; added: number; total: number }> {
  const seeds = readWordpressSeeds();
  const known = new Set(seeds.map((s) => s.slug));
  const all = await institutions();
  const n = opts.slice > 0 ? Math.min(opts.slice, all.length) : all.length;
  const start = opts.slice > 0 ? ((Math.floor(Date.now() / 86_400_000) + (opts.offset ?? 0)) * n) % all.length : 0;
  const todo = Array.from({ length: n }, (_, k) => all[(start + k) % all.length]!);
  let checked = 0;
  let added = 0;
  const save = () => writeFileSync(WORDPRESS_SEEDS, `${JSON.stringify([...seeds].sort((a, b) => a.slug.localeCompare(b.slug))).replace(/\},\{"origin"/g, '},\n{"origin"')}\n`);
  await mapLimit(todo, opts.concurrency, async (i) => {
    if (opts.stopAt && Date.now() > opts.stopAt) return;
    checked++;
    const seed = await probe(i).catch(() => null);
    if (seed && !known.has(seed.slug)) {
      known.add(seed.slug);
      seeds.push(seed);
      added++;
      if (added % 50 === 0) {
        console.log(`  ${checked}/${todo.length} checked, ${added} found`);
        save();
      }
    }
  });
  if (added) save();
  return { checked, added, total: seeds.length };
}
