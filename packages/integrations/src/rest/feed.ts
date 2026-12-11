/**
 * News feeds (RSS 2.0, RSS 1.0 and Atom). Many organisations publish their announcements as a feed and nothing
 * else; an action marked `x-response-format: feed` reads one and gets the same small JSON shape whichever
 * format the site uses. Text only: markup is removed, and links other than http(s) are dropped.
 */
export interface FeedItem {
  title: string;
  link: string;
  /** When it was published (ISO 8601), or null when the feed gives no readable date. */
  date: string | null;
  summary: string;
}

export interface Feed {
  title: string;
  items: FeedItem[];
}

export const FEED_ACCEPT = "application/rss+xml, application/atom+xml, application/rdf+xml;q=0.9, application/xml;q=0.8, text/xml;q=0.8, */*;q=0.1";
export const FEED_MAX_ITEMS = 25;

// Control, zero-width and direction-changing characters have no place in a headline.
const CONTROL = new RegExp("[\\u0000-\\u001f\\u007f-\\u009f\\u200b-\\u200f\\u2028-\\u202e\\ufeff]", "g");

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“" };

function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]{1,6}|#\d{1,7}|[a-z]{2,8});/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : " ";
    }
    return NAMED[e.toLowerCase()] ?? m;
  });
}

/** Plain text of an element's content: CDATA unwrapped, entities decoded, markup and control characters removed. */
function text(raw: string, max: number): string {
  let s = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, c: string) => c);
  // Content is often escaped HTML inside XML, so decode, drop the markup, and decode what the markup contained.
  s = decode(s)
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]{0,2000}>/g, " ");
  s = decode(s)
    .replace(CONTROL, " ")
    .replace(/\s+/g, " ")
    .trim();
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
}

const inner = (block: string, tag: string): string | null => new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}\\s*>`, "i").exec(block)?.[1] ?? null;

function firstOf(block: string, tags: string[]): string {
  for (const t of tags) {
    const v = inner(block, t);
    if (v && v.trim()) return v;
  }
  return "";
}

function httpLink(raw: string): string {
  const s = decode(raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, c: string) => c)).trim();
  if (!/^https?:\/\/[^\s<>"']{3,2000}$/i.test(s)) return "";
  try {
    return new URL(s).toString();
  } catch {
    return "";
  }
}

function linkOf(block: string, atom: boolean): string {
  if (atom) {
    const links = [...block.matchAll(/<link\b([^>]*)\/?>/gi)].map((m) => m[1] ?? "");
    const attr = (a: string, n: string) => new RegExp(`\\b${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i").exec(a)?.slice(1).find((x) => x !== undefined) ?? "";
    const pick = links.find((a) => attr(a, "rel") === "alternate") ?? links.find((a) => !attr(a, "rel"));
    return pick ? httpLink(attr(pick, "href")) : "";
  }
  return httpLink(firstOf(block, ["link"])) || httpLink(inner(block, "guid") ?? "");
}

function dateOf(block: string): string | null {
  const raw = text(firstOf(block, ["pubDate", "dc:date", "published", "updated", "date"]), 80);
  const t = raw ? Date.parse(raw) : NaN;
  // A date far in the future is a broken clock or a typo, not news.
  return Number.isFinite(t) && t > 0 && t < Date.now() + 2 * 86_400_000 ? new Date(t).toISOString() : null;
}

/** Whether a response body looks like a feed at all (checked before parsing, so ordinary pages are left alone). */
export function looksLikeFeed(body: string): boolean {
  return /<(rss|feed|rdf:RDF)[\s>]/i.test(body.slice(0, 3000));
}

/** Read a feed. Returns null when the text is not a feed or has no usable entries. */
export function parseFeed(xml: string, maxItems = FEED_MAX_ITEMS): Feed | null {
  if (typeof xml !== "string" || !looksLikeFeed(xml)) return null;
  const body = xml.replace(/<!--[\s\S]*?-->/g, "");
  const atom = /<feed[\s>]/i.test(body.slice(0, 3000)) && !/<rss[\s>]/i.test(body.slice(0, 3000));
  const blocks = [...body.matchAll(atom ? /<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry\s*>/gi : /<item(?:\s[^>]*)?>([\s\S]*?)<\/item\s*>/gi)].map((m) => m[1] ?? "");
  const head = body.slice(0, body.search(atom ? /<entry[\s>]/i : /<item[\s>]/i) >>> 0 || body.length);
  const items: FeedItem[] = [];
  for (const b of blocks) {
    const title = text(firstOf(b, ["title"]), 200);
    const link = linkOf(b, atom);
    if (!title || !link) continue;
    items.push({ title, link, date: dateOf(b), summary: text(firstOf(b, atom ? ["summary", "content"] : ["description", "content:encoded"]), 300) });
    if (items.length >= maxItems) break;
  }
  if (!items.length) return null;
  return { title: text(firstOf(head, ["title"]), 200), items };
}
