import { describe, expect, it } from "vitest";
import { fromTemplate, packedKind, parseFeed, parseOpenApi, toTemplate, type PackedSite } from "../../packages/integrations/src/index.js";
import { feedLinks, feedProblem, pageTitle } from "../../packages/site-agent/src/feeds.js";
import { nameAgrees } from "../../packages/site-agent/src/wordpress.js";

const day = (n: number) => new Date(Date.now() - n * 86_400_000).toUTCString();
const rss = (items: string) => `<?xml version="1.0" encoding="UTF-8"?><!-- made by x --><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>Town of Example &amp; District</title><link>https://www.example.org</link>${items}</channel></rss>`;
const item = (n: number, extra = "") => `<item><title><![CDATA[Notice ${n} <b>bold</b>]]></title><link>https://www.example.org/news/${n}?a=1&amp;b=2</link><pubDate>${day(n)}</pubDate><description>&lt;p&gt;Road works &amp;amp; closures&lt;script&gt;alert(1)&lt;/script&gt; on &#8220;Main St&#8221;.&lt;/p&gt;</description>${extra}</item>`;

describe("news feeds: reading", () => {
  it("reads RSS into plain text entries", () => {
    const f = parseFeed(rss([1, 2, 3].map((n) => item(n)).join("")))!;
    expect(f.title).toBe("Town of Example & District");
    expect(f.items).toHaveLength(3);
    expect(f.items[0]).toMatchObject({ title: "Notice 1 bold", link: "https://www.example.org/news/1?a=1&b=2" });
    expect(f.items[0]!.summary).toBe("Road works & closures on “Main St”.");
    expect(f.items[0]!.date).toMatch(/^\d{4}-\d\d-\d\dT/);
  });
  it("reads Atom, taking the page link rather than the feed's own", () => {
    const f = parseFeed(
      `<feed xmlns="http://www.w3.org/2005/Atom"><title>Example Museum</title><link rel="self" href="https://m.example/atom.xml"/><entry><title type="html">Open late</title><link rel="self" href="https://m.example/atom/1"/><link rel="alternate" type="text/html" href="https://m.example/open-late"/><updated>2026-01-05T10:00:00Z</updated><summary>Thursday evenings</summary></entry></feed>`,
    )!;
    expect(f.title).toBe("Example Museum");
    expect(f.items).toEqual([{ title: "Open late", link: "https://m.example/open-late", date: "2026-01-05T10:00:00.000Z", summary: "Thursday evenings" }]);
  });
  it("drops entries without a title or with a link that is not a web address", () => {
    const f = parseFeed(rss(`<item><title>Bad</title><link>javascript:alert(1)</link></item><item><title></title><link>https://www.example.org/x</link></item>${item(1)}`))!;
    expect(f.items.map((i) => i.title)).toEqual(["Notice 1 bold"]);
  });
  it("is not fooled by ordinary pages or empty feeds", () => {
    expect(parseFeed("<!doctype html><html><head><title>Hi</title></head></html>")).toBeNull();
    expect(parseFeed(rss(""))).toBeNull();
    expect(parseFeed('{"items":[]}')).toBeNull();
  });
  it("keeps at most 25 entries and removes hidden control characters", () => {
    const f = parseFeed(rss(Array.from({ length: 40 }, (_, n) => item(n + 1, "")).join("")).replace("Notice 1 ", "Notice‮ 1 "))!;
    expect(f.items).toHaveLength(25);
    expect(f.items[0]!.title).not.toContain("‮");
  });
});

describe("news feeds: which ones are offered", () => {
  const feed = (links: string[], ages: number[]) => ({ title: "x", items: links.map((link, k) => ({ title: `t${k}`, link, date: new Date(Date.now() - (ages[k] ?? 1) * 86_400_000).toISOString(), summary: "" })) });
  const own = ["https://www.example.org/a", "https://example.org/b", "https://www.example.org/c"];
  it("accepts a recent feed of the site's own pages", () => {
    expect(feedProblem(feed(own, [1, 2, 3]), "www.example.org")).toBeNull();
  });
  it("rejects short, stale, undated and off-site feeds", () => {
    expect(feedProblem(feed(own.slice(0, 2), [1, 2]), "example.org")).toBe("fewer than 3 entries");
    expect(feedProblem(feed(own, [600, 700, 800]), "example.org")).toBe("nothing new in 18 months");
    expect(feedProblem({ title: "x", items: own.map((link) => ({ title: "t", link, date: null, summary: "" })) }, "example.org")).toBe("entries are not dated");
    expect(feedProblem(feed(["https://spam.test/1", "https://spam.test/2", "https://www.example.org/c"], [1, 1, 1]), "example.org")).toBe("entries link to other sites");
    expect(feedProblem(null, "example.org")).toBe("not a news feed");
  });
  it("finds the feed a home page names, skipping comment feeds", () => {
    const html = `<html><head><title> Example  Town\n Council </title>
      <link rel="stylesheet" href="/a.css">
      <link rel='alternate' type='application/rss+xml' title='Example &raquo; Comments Feed' href='/comments/feed/'>
      <link rel="alternate" type="application/rss+xml" title="Example Feed" href="/feed/?x=1&amp;y=2">
      <link rel="alternate" type="application/atom+xml" href="https://other.test/atom.xml">
      <link rel="alternate" hreflang="de" href="/de/"></head></html>`;
    expect(feedLinks(html, "https://www.example.org/")).toEqual(["https://www.example.org/feed/?x=1&y=2", "https://other.test/atom.xml"]);
    expect(pageTitle(html)).toBe("Example Town Council");
  });
  it("checks the site's own title against the recorded name", () => {
    expect(nameAgrees("Home | Riverside Hospice", "", "Riverside Hospice Trust", "riversidehospice.org.uk")).toBe(true);
    expect(nameAgrees("Best casino bonuses 2026", "", "Riverside Hospice Trust", "riversidehospice.org.uk")).toBe(false);
  });
});

describe("news feeds: stored one line per site", () => {
  const site: PackedSite = { s: "org-example-org", n: "Example Town Council", c: "government", o: "https://www.example.org", p: "UK Charity Commission 123", w: "", r: "2 rules apply", t: "2026-12-11T00:00:00.000Z", k: "org_example", a: ["latestUpdates"], f: "/feed/?x=1" };
  const openapi = {
    openapi: "3.0.3",
    info: { title: site.n, description: `The official website of ${site.n} (${site.p}): latest news and announcements.`, version: "2026-12-11", "x-skill": site.s },
    servers: [{ url: site.o }],
    paths: { [site.f!]: { get: { operationId: "latestUpdates", summary: `Latest news and announcements from ${site.n}`, "x-action-key": `government.${site.k}_updates.list`, "x-response-format": "feed", parameters: [], responses: { "200": { description: "OK" } } } } },
  };
  it("rebuilds the same description from the shared template", () => {
    const tpl = toTemplate(openapi, site) as { paths: Record<string, unknown> };
    expect(Object.keys(tpl.paths)).toEqual(["{{feed}}"]);
    expect(JSON.stringify(tpl)).not.toContain("example.org");
    expect(fromTemplate(tpl, site)).toEqual(openapi);
    expect(packedKind(site)).toBe("feed");
    const other = { ...site, s: "org-other-test", n: "Other Museum", o: "https://other.test", k: "org_other", f: "/rss.xml", c: "places" };
    const doc = fromTemplate(tpl, other) as typeof openapi;
    expect(Object.keys(doc.paths)).toEqual(["/rss.xml"]);
    expect(doc.servers[0]!.url).toBe("https://other.test");
  });
  it("is read by the engine as a feed action with no inputs", () => {
    const { operations } = parseOpenApi(openapi) as { operations: Array<{ operationId: string; path: string; responseFormat?: string; parameters: unknown[]; sideEffect: string }> };
    expect(operations).toHaveLength(1);
    expect(operations[0]).toMatchObject({ operationId: "latestUpdates", path: "/feed/?x=1", responseFormat: "feed", sideEffect: "read" });
    expect(operations[0]!.parameters).toHaveLength(0);
  });
});
