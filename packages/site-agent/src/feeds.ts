import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FEED_ACCEPT, parseFeed, type Feed } from "@iae/integrations";
import { mapLimit, politeGet } from "./http.js";
import { robotsFor } from "./robots.js";
import { WORLD, hash, nameAgrees, slugOf, worldOrganisations, type Institution } from "./wordpress.js";

/**
 * Many organisations publish their news as a feed (RSS or Atom) and offer no other open interface. This finds
 * those feeds for organisations on the verified lists (seeds/SOURCES.md), starting from each organisation's own
 * home page: the page names its feed in a standard <link rel="alternate"> tag. A site is kept only if
 *   - its robots.txt allows both the home page and the feed,
 *   - the feed is on the organisation's own site and its entries link back to that site,
 *   - it has at least three entries and one from the last 18 months,
 *   - and the site's own title shares a distinctive word with the recorded name (a lapsed domain run by
 *     someone else does not pass).
 * No address is guessed: a site that does not name a feed on its home page is left alone.
 */
export interface FeedSeed {
  origin: string;
  slug: string;
  name: string;
  category: string;
  place: string;
  /** The feed's address on the site: path and query, e.g. /feed/ or /?format=rss */
  feed: string;
}

const HERE = dirname(fileURLToPath(import.meta.url));
export const FEED_SEEDS = process.env.IAE_FEED_SEEDS ?? join(HERE, "..", "seeds", "feeds.json");
/**
 * Organisations to check for a feed: the world list (category, domain, name, where it is recorded), or several such
 * lists named in IAE_FEED_LISTS separated by ":" (a bulk run reads the earlier lists back out of the repository's history).
 */
export const FEED_LISTS = (process.env.IAE_FEED_LISTS ?? WORLD).split(":").filter(Boolean);
export const FEED_MAX_AGE_DAYS = 548;
/** A feed address is stored in every description, so it has to be short and plain. */
const FEED_PATH = /^\/[A-Za-z0-9\-._~/%?=&+,;:@]{0,118}$/;

export function readFeedSeeds(): FeedSeed[] {
  return existsSync(FEED_SEEDS) ? (JSON.parse(readFileSync(FEED_SEEDS, "utf8")) as FeedSeed[]) : [];
}

const attr = (tag: string, name: string): string => new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, "i").exec(tag)?.slice(1).find((x) => x !== undefined) ?? "";
const unescape = (s: string) => s.replace(/&amp;/gi, "&").replace(/&#0?38;/g, "&").replace(/&#x26;/gi, "&");

/** Feed addresses a page names in its <head>, in page order. Comment feeds are not news. */
export function feedLinks(html: string, pageUrl: string): string[] {
  const out: string[] = [];
  for (const m of html.slice(0, 400_000).matchAll(/<link\b[^>]{0,1000}>/gi)) {
    const tag = m[0];
    if (!/\balternate\b/i.test(attr(tag, "rel")) || !/^application\/(rss|atom)\+xml$/i.test(attr(tag, "type").trim())) continue;
    const href = unescape(attr(tag, "href")).trim();
    if (!href || /comments?/i.test(href) || /comments?|kommentar|commentaire|comentario/i.test(attr(tag, "title"))) continue;
    try {
      const u = new URL(href, pageUrl);
      u.hash = "";
      if (u.protocol === "http:" || u.protocol === "https:") out.push(u.toString());
    } catch {
      /* not an address */
    }
  }
  return [...new Set(out)];
}

export const pageTitle = (html: string): string =>
  (/<title[^>]*>([\s\S]{0,400}?)<\/title>/i.exec(html.slice(0, 200_000))?.[1] ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const bare = (h: string) => h.toLowerCase().replace(/^www\./, "");

/** Why a feed is not good enough to offer, or null when it is. */
export function feedProblem(feed: Feed | null, host: string, now = Date.now()): string | null {
  if (!feed) return "not a news feed";
  if (feed.items.length < 3) return "fewer than 3 entries";
  const own = feed.items.filter((i) => {
    try {
      return bare(new URL(i.link).hostname) === bare(host);
    } catch {
      return false;
    }
  });
  // Entries have to lead back to the organisation's own site: a feed of other people's pages is not its news.
  if (own.length < 3 || own.length < feed.items.length * 0.8) return "entries link to other sites";
  const newest = Math.max(0, ...feed.items.map((i) => (i.date ? Date.parse(i.date) : 0)));
  if (!newest) return "entries are not dated";
  if (now - newest > FEED_MAX_AGE_DAYS * 86_400_000) return "nothing new in 18 months";
  return null;
}

export type FeedProbe = { seed: FeedSeed } | { skipped: string };

export async function probeFeed(i: Institution): Promise<FeedProbe> {
  let why = "site did not answer";
  for (const first of [`www.${i.domain}`, i.domain]) {
    const robots = await robotsFor(`https://${first}`).catch(() => null);
    if (!robots) continue;
    if (!robots.allows("/")) {
      why = "robots.txt does not allow it";
      continue;
    }
    const page = await politeGet(`https://${first}/`, { timeoutMs: 10_000, maxBytes: 1_500_000, accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5" }).catch(() => null);
    if (!page || page.status !== 200 || !page.text) continue;
    // The home page may answer from the other spelling of the same domain, never from somewhere else.
    const at = new URL(page.url || `https://${first}/`);
    if (at.protocol !== "https:" || bare(at.hostname) !== bare(i.domain) || (at.port && at.port !== "443")) return { skipped: "home page is on another site" };
    const origin = `https://${at.hostname}`;
    const rules = at.hostname === first ? robots : await robotsFor(origin).catch(() => null);
    if (!rules) return { skipped: "site did not answer" };
    const links = feedLinks(page.text, at.toString()).filter((u) => {
      const x = new URL(u);
      return x.protocol === "https:" && x.hostname === at.hostname && !x.port && FEED_PATH.test(`${x.pathname}${x.search}`);
    });
    if (!links.length) return { skipped: "home page names no news feed" };
    why = "no usable feed";
    for (const link of links.slice(0, 2)) {
      const x = new URL(link);
      const path = `${x.pathname}${x.search}`;
      if (!rules.allows(path)) {
        why = "robots.txt does not allow the feed";
        continue;
      }
      const res = await politeGet(link, { timeoutMs: 12_000, maxBytes: 1_000_000, accept: FEED_ACCEPT }).catch(() => null);
      if (!res || res.status !== 200 || new URL(res.url || link).hostname !== at.hostname) continue;
      const feed = parseFeed(res.text);
      const problem = feedProblem(feed, at.hostname);
      if (problem) {
        why = problem;
        continue;
      }
      if (!nameAgrees(pageTitle(page.text), feed!.title, i.name, i.domain, i.alt)) return { skipped: "site title does not match the recorded name" };
      return { seed: { origin, slug: slugOf(i), name: i.name, category: i.category, place: i.place, feed: path } };
    }
    return { skipped: why };
  }
  return { skipped: why };
}

/** Check a share of the list (split between machines by domain) and add what passes to seeds/feeds.json. */
export async function discoverFeeds(opts: { concurrency: number; stopAt?: number; shard?: { index: number; of: number }; known?: Iterable<string>; limit?: number }): Promise<{ checked: number; added: number; total: number; reasons: Record<string, number> }> {
  const seeds = readFeedSeeds();
  const known = new Set([...seeds.map((s) => s.slug), ...(opts.known ?? [])]);
  const first = new Map<string, Institution>();
  const mine = opts.shard ? (d: string) => hash(d) % opts.shard!.of === opts.shard!.index : undefined;
  for (const file of FEED_LISTS) for (const i of worldOrganisations(file, mine)) if (!first.has(i.domain)) first.set(i.domain, i);
  let todo = [...first.values()].filter((i) => !known.has(slugOf(i)));
  if (opts.shard) todo = todo.filter((i) => hash(i.domain) % opts.shard!.of === opts.shard!.index);
  if (opts.limit) todo = todo.slice(0, opts.limit);
  const reasons: Record<string, number> = {};
  let checked = 0;
  let added = 0;
  const save = () => writeFileSync(FEED_SEEDS, `${JSON.stringify([...seeds].sort((a, b) => a.slug.localeCompare(b.slug))).replace(/\},\{"origin"/g, '},\n{"origin"')}\n`);
  await mapLimit(todo, opts.concurrency, async (i) => {
    if (opts.stopAt && Date.now() > opts.stopAt) return;
    checked++;
    if (checked % 1000 === 0) console.log(`  ${checked}/${todo.length} checked, ${added} found`);
    const r = await probeFeed(i).catch((): FeedProbe => ({ skipped: "site did not answer" }));
    if ("skipped" in r) {
      reasons[r.skipped] = (reasons[r.skipped] ?? 0) + 1;
      return;
    }
    if (known.has(r.seed.slug)) return;
    known.add(r.seed.slug);
    seeds.push(r.seed);
    added++;
    if (added % 50 === 0) save();
  });
  if (added) save();
  return { checked, added, total: seeds.length, reasons };
}
