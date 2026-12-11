import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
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

export const WORDPRESS_SEEDS = process.env.IAE_WORDPRESS_SEEDS ?? join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "wordpress.json");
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

export interface Institution {
  domain: string;
  name: string;
  category: string;
  /** Slug prefix: which official list the institution comes from. */
  prefix: string;
  place: string;
  /** The same organisation's name in other languages (its site may not be in English). */
  alt?: string[];
}

// Other lists, prepared once into seeds/us-institutions.tsv: school districts, museums, insured banks and credit unions
// from federal registers; the rest are named US organisations and their official websites as recorded on Wikidata.
const KINDS: Record<string, { prefix: string; category: string }> = {
  k12: { prefix: "usk12", category: "education" },
  mus: { prefix: "usmuseum", category: "places" },
  bank: { prefix: "usbank", category: "finance" },
  cu: { prefix: "uscu", category: "finance" },
  fin: { prefix: "usfin", category: "finance" },
  co: { prefix: "uscompany", category: "business" },
  hosp: { prefix: "ushospital", category: "health" },
  lib: { prefix: "uslibrary", category: "education" },
  city: { prefix: "uscity", category: "government" },
  trans: { prefix: "ustransport", category: "travel" },
  news: { prefix: "usnews", category: "media" },
  tv: { prefix: "ustv", category: "media" },
  radio: { prefix: "usradio", category: "media" },
  sch: { prefix: "usschool", category: "education" },
  org: { prefix: "usorg", category: "business" },
  npo: { prefix: "usnonprofit", category: "social" },
};
// Organisations worldwide and their official websites (seeds/world-organisations.tsv.gz, one row per organisation:
// category, domain, name, where it is recorded). Lists 1 to 4 came from Wikidata (a bare item number); list 5 comes
// from official registers and names the register and the organisation's number there (see seeds/SOURCES.md).
// Only read for a bulk run (--world).
// IAE_WORLD_LIST names another list with the same columns (a bulk run over a list too large to keep in the repository).
export const WORLD = process.env.IAE_WORLD_LIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "world-organisations.tsv.gz");
const WORLD_CATEGORIES = new Set(["business", "education", "government", "social", "places", "health", "finance", "media"]);
const LISTED = join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "us-institutions.tsv");

/** `keep` picks the domains wanted (one machine's share of a bulk run), so a list of millions never sits in memory whole. */
export function worldOrganisations(file = WORLD, keep?: (domain: string) => boolean): Institution[] {
  if (!existsSync(file)) return [];
  const out: Institution[] = [];
  // Read line by line from the bytes: the whole list as one string can be larger than a string may be.
  const data = gunzipSync(readFileSync(file), { maxOutputLength: 4 * 1024 ** 3 });
  for (let at = 0; at < data.length; ) {
    let end = data.indexOf(10, at);
    if (end < 0) end = data.length;
    const line = data.toString("utf8", at, end);
    at = end + 1;
    const [category, domain, name, item, alt] = line.split("\t");
    if (!category || !domain || !name || !WORLD_CATEGORIES.has(category) || (keep && !keep(domain))) continue;
    out.push({ domain, name: name.slice(0, 80), category, prefix: "org", place: item ? (/^Q\d+$/.test(item) ? `Wikidata ${item}` : item) : "", ...(alt ? { alt: alt.split("|").filter(Boolean) } : {}) });
  }
  return out;
}

export const slugOf = (i: Institution) =>
  // Organisations worldwide keep their whole domain in the slug: example.com and example.org are different organisations.
  `${i.prefix}-${(i.prefix === "org" ? i.domain : i.domain.replace(/\.(gov|edu|org|com|net|us)$/, "")).replace(/[^a-z0-9]+/g, "-")}`.slice(0, 60).replace(/-+$/, "");

/** A stable number for a domain, used to split a long list between machines. */
export const hash = (s: string) => {
  let h = 2166136261;
  for (let k = 0; k < s.length; k++) h = Math.imul(h ^ s.charCodeAt(k), 16777619);
  return h >>> 0;
};

async function institutions(kinds?: string[], world = false, shard?: { index: number; of: number }): Promise<Institution[]> {
  if (world) {
    const first = new Map<string, Institution>();
    for (const i of worldOrganisations(WORLD, shard ? (d) => hash(d) % shard.of === shard.index : undefined)) if (!first.has(i.domain)) first.set(i.domain, i);
    return [...first.values()];
  }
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
      if (!k || !domain || !name || (kinds && !kinds.includes(kind!))) continue;
      out.push({ domain, name, category: k.category, prefix: k.prefix, place: place ?? "" });
    }
  }
  const first = new Map<string, Institution>();
  for (const i of out) if (!first.has(i.domain)) first.set(i.domain, i);
  return [...first.values()].filter((i) => !kinds || !["usgov", "usedu"].includes(i.prefix));
}

const keyword = (title: string) =>
  title
    .replace(/&[#a-z0-9]+;/gi, " ")
    .split(/[^A-Za-z]+/)
    .filter((w) => w.length >= 5)
    .sort((a, b) => b.length - a.length)[0]
    ?.toLowerCase() ?? "";

const GENERIC = new Set(
  (
    "that this with from your home welcome official website site page news city town village county state school schools district public bank banking museum library hospital health medical center centre national american america united states association society foundation institute company corporation group trust credit union federal community radio television station high academy college university church services service department board first " +
    // Joining words, and the same generic words in other languages: sharing one of these says nothing about who runs a site.
    "the and for not are was has our all new one its inc ltd llc gmbh sarl srl spa org com net www der die das und von van den des les los las del della dei per para por con sur aux une uno una och med het een voor " +
    "universidad universidade universita universite universitat universiteit universitet hochschule museo museu musee stadt gemeinde verein ayuntamiento municipio comune mairie ville escuela colegio scuola ecole schule lycee instituto istituto institut fundacion fundacao fondation fondazione stiftung asociacion associacao associazione sociedad sociedade societe societa banco banque banca club international internacional nacional nazionale nationale official oficial officiel offizielle"
  ).split(" "),
);
// Accents are folded, so a name and a title written with and without them still meet.
const words = (s: string) => new Set(s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&[#a-z0-9]+;/gi, " ").split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !GENERIC.has(w)));

/** The site's own title must share a distinctive word with the listed name, or spell its initials: guards against a lapsed domain now run by someone else. */
export async function titleMatches(origin: string, name: string, domain: string, alt: string[] = []): Promise<boolean> {
  const res = await politeGet(`${origin}/wp-json/?_fields=name,description`, { timeoutMs: 10_000, maxBytes: 600_000 }).catch(() => null);
  const b = res?.status === 200 ? (res.body as { name?: unknown; description?: unknown }) : null;
  if (!b || typeof b.name !== "string") return false;
  return nameAgrees(b.name, typeof b.description === "string" ? b.description : "", name, domain, alt);
}

/** The same check on text already in hand: what a site calls itself (and its tagline) against the listed name. */
export function nameAgrees(siteName: string, tagline: string, name: string, domain: string, alt: string[] = []): boolean {
  const b = { name: siteName };
  const title = words(`${siteName} ${tagline}`);
  const listed = words([name, ...alt].join(" "));
  for (const w of listed) if (title.has(w)) return true;
  const compact = b.name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const initialsOf = (n: string) => n.split(/[^A-Za-z]+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("").toLowerCase();
  if (compact.length >= 3 && alt.some((n) => initialsOf(n) === compact)) return true;
  const initials = initialsOf(name);
  const label = domain.split(".")[0]!.replace(/[^a-z0-9]/g, "");
  // Short names (call signs, tickers, abbreviations): the title itself is the abbreviation the name or the listed domain spells.
  const bare = compact.replace(/^www/, "").replace(/(org|com|net|us|edu)$/, "");
  return compact.length >= 3 && (compact === initials || ((compact === label || bare === label) && [...listed].some((w) => label.includes(w))));
}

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
    // Government and university domains are vouched for by their registries; every other list gets the title check.
    if (!["usgov", "usedu"].includes(i.prefix) && !(await titleMatches(origin, i.name, i.domain, i.alt))) return null;
    return { origin, slug: slugOf(i), name: i.name, category: i.category, place: i.place, word };
  }
  return null;
}

/** Check a slice of the institution lists (a different slice each day; --slice 0 checks everything). */
export async function discoverWordpress(opts: { slice: number; offset?: number; concurrency: number; stopAt?: number; kinds?: string[]; world?: boolean; shard?: { index: number; of: number }; known?: Iterable<string> }): Promise<{ checked: number; added: number; total: number }> {
  const seeds = readWordpressSeeds();
  const known = new Set([...seeds.map((s) => s.slug), ...(opts.known ?? [])]);
  let all = await institutions(opts.kinds, opts.world, opts.shard);
  // A bulk run is split between machines by domain, and skips what the library already has.
  if (opts.shard) all = all.filter((i) => hash(i.domain) % opts.shard!.of === opts.shard!.index);
  if (opts.world) all = all.filter((i) => !known.has(slugOf(i)));
  if (!all.length) return { checked: 0, added: 0, total: seeds.length };
  const n = opts.slice > 0 ? Math.min(opts.slice, all.length) : all.length;
  const start = opts.slice > 0 ? ((Math.floor(Date.now() / 86_400_000) + (opts.offset ?? 0)) * n) % all.length : 0;
  const todo = Array.from({ length: n }, (_, k) => all[(start + k) % all.length]!);
  let checked = 0;
  let added = 0;
  const save = () => writeFileSync(WORDPRESS_SEEDS, `${JSON.stringify([...seeds].sort((a, b) => a.slug.localeCompare(b.slug))).replace(/\},\{"origin"/g, '},\n{"origin"')}\n`);
  await mapLimit(todo, opts.concurrency, async (i) => {
    if (opts.stopAt && Date.now() > opts.stopAt) return;
    checked++;
    if (checked % 1000 === 0) console.log(`  ${checked}/${todo.length} checked, ${added} found`);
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
