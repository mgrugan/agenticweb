import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { politeGet } from "./http.js";

/**
 * Finds US cities, counties, states and agencies that publish public data on ArcGIS, using the public ArcGIS
 * Online search. Each run asks a different slice of questions (state x topic), so over about five weeks the
 * whole grid is covered and then repeats. New organisations are appended to seeds/arcgis.json; the portals
 * command then tests them like any other site.
 *
 * Only organisations publishing under a named institution are kept: anyone can open an account on the
 * platform, so personal accounts, training material and entries naming a private person are left out.
 */
export interface ArcgisSeed {
  base: string;
  slug: string;
  name: string;
  services: Array<{ path: string; title: string; snippet: string }>;
}

export const ARCGIS_SEEDS = join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "arcgis.json");

const STATES =
  "Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming".split(
    ",",
  );
const TOPICS =
  "county,city,parcels,zoning,schools,police,fire,transit,parks,permits,crime,election,hospital,flood,roads,tax,utility,water,airport,housing,business,health,energy,agriculture,university,broadband,library,trails,address,traffic,wildfire,assessor,employment,population,district,tribal,railroad,solar,environment,emergency".split(
    ",",
  );

const BAD = /esri|arcgis|test|demo|training|sample|tutorial|student|class\b|workshop/i;
const INSTITUTION =
  /\b(city|county|town|village|state|department|dept|university|college|district|authority|commission|agency|bureau|office|council|government|association|service|survey|administration|national|federal|u\.?s\.?|usda|noaa|nasa|epa|fema|usgs|dot|police|sheriff|fire|health|school|port|transit|parks|planning|gis|borough|township|parish|tribe|nation|institute|center|foundation|library|utilities|water|energy|conservancy|trust)\b/i;
const PERSONAL = /@|\(\d{3}\)|\d{3}[-. ]\d{4}|\d{4}/;
const NOT_US = /manitoba|ontario|quebec|alberta|british columbia|saskatchewan|nova scotia|new brunswick|canada|canadian|australia|united kingdom|\bindia\b|ireland/i;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
const top = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1])[0]?.[0];

interface Org {
  base: string;
  owners: Record<string, number>;
  credits: Record<string, number>;
  items: Record<string, { title: string; snippet: string; views: number }>;
}

export function readArcgisSeeds(): ArcgisSeed[] {
  return existsSync(ARCGIS_SEEDS) ? (JSON.parse(readFileSync(ARCGIS_SEEDS, "utf8")) as ArcgisSeed[]) : [];
}

/** Turn what the search returned for one organisation into a seed, or null if it does not meet the rules. */
export function toSeed(o: Org): ArcgisSeed | null {
  const items = Object.entries(o.items)
    .filter(([p]) => /^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)?\/(FeatureServer|MapServer)$/.test(p))
    .sort((a, b) => b[1].views - a[1].views);
  if (items.length < 2 || items.reduce((s, [, v]) => s + v.views, 0) < 300) return null;
  const u = new URL(o.base);
  const hosted = /^services\d*\.arcgis\.com$/.test(u.hostname);
  const owner = top(o.owners) ?? "";
  let credit = top(o.credits);
  if (credit && PERSONAL.test(credit)) return null;
  if (credit && (BAD.test(credit) || /[,;|]|http|©|copyright/i.test(credit) || credit.length < 4)) credit = undefined;
  if (hosted && (!credit || !INSTITUTION.test(credit) || /download|www\.|\.com|\.org/i.test(credit))) return null;
  if (!hosted && !/\.(gov|us|edu|org|mil)$/.test(u.hostname)) return null;
  const name = credit ?? u.hostname.replace(/^www\./, "");
  if (!name || BAD.test(name) || BAD.test(owner) || NOT_US.test(name)) return null;
  const id = hosted ? (u.pathname.split("/")[1] ?? "").slice(0, 6).toLowerCase() : "";
  const slug = (hosted ? `usgis-${slugify(name).slice(0, 44)}-${slugify(id)}` : `usgis-${slugify(u.hostname.replace(/^www\./, "")).slice(0, 50)}`).replace(/-+$/, "");
  return { base: o.base, slug, name: name.slice(0, 70), services: items.slice(0, 6).map(([path, v]) => ({ path, title: v.title.replace(/_/g, " ").slice(0, 90), snippet: v.snippet })) };
}

export async function discoverArcgis(opts: { queries: number; pages: number; offset?: number; stopAt?: number }): Promise<{ asked: number; found: number; added: number; total: number }> {
  const grid = STATES.flatMap((s) => TOPICS.map((t) => `"${s}" AND ${t}`));
  // A different slice every day; `offset` lets a manual run pick another slice.
  const start = ((Math.floor(Date.now() / 86_400_000) + (opts.offset ?? 0)) * opts.queries) % grid.length;
  const orgs = new Map<string, Org>();
  let asked = 0;
  for (let q = 0; q < opts.queries; q++) {
    if (opts.stopAt && Date.now() > opts.stopAt) break;
    const term = grid[(start + q) % grid.length]!;
    for (let page = 0; page < opts.pages; page++) {
      const query = `type:"Feature Service" AND access:public AND culture:en-us AND ${term}`;
      const url = `https://www.arcgis.com/sharing/rest/search?q=${encodeURIComponent(query)}&f=json&num=100&start=${page * 100 + 1}&sortField=numViews&sortOrder=desc&bbox=-125,24,-66,50`;
      const res = await politeGet(url, { timeoutMs: 30_000, maxBytes: 8_000_000 }).catch(() => null);
      asked++;
      type Item = { url?: string; owner?: string; accessInformation?: string; title?: string; snippet?: string; numViews?: number };
      const body = res?.body as { results?: Item[]; nextStart?: number } | null;
      if (!res || res.status !== 200 || !body?.results) break;
      for (const r of body.results) {
        const m = /^(https:\/\/[^/]+(?:\/[^/]+)*?\/rest\/services)\/(.+?)\/(FeatureServer|MapServer)(?:\/\d+)?\/?$/i.exec(r.url ?? "");
        if (!m) continue;
        const base = m[1]!.replace(/\/ArcGIS\/rest/i, "/arcgis/rest");
        const key = base.toLowerCase();
        const o = orgs.get(key) ?? { base, owners: {}, credits: {}, items: {} };
        if (r.owner) o.owners[r.owner] = (o.owners[r.owner] ?? 0) + 1;
        const credit = String(r.accessInformation ?? "")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        if (credit && credit.length <= 70) o.credits[credit] = (o.credits[credit] ?? 0) + 1;
        o.items[`${m[2]}/${m[3]}`] = { title: String(r.title ?? ""), snippet: String(r.snippet ?? "").slice(0, 300), views: r.numViews ?? 0 };
        orgs.set(key, o);
      }
      if (!body.nextStart || body.nextStart < 0) break;
    }
  }
  const seeds = readArcgisSeeds();
  const bases = new Set(seeds.map((s) => s.base.toLowerCase()));
  const slugs = new Set(seeds.map((s) => s.slug));
  let added = 0;
  for (const o of orgs.values()) {
    if (bases.has(o.base.toLowerCase())) continue;
    const seed = toSeed(o);
    if (!seed || slugs.has(seed.slug)) continue;
    seeds.push(seed);
    slugs.add(seed.slug);
    added++;
  }
  if (added) writeFileSync(ARCGIS_SEEDS, `${JSON.stringify(seeds).replace(/\},\{"base"/g, '},\n{"base"')}\n`);
  return { asked, found: orgs.size, added, total: seeds.length };
}
