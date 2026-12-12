import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { learnSite, type Outcome } from "./agent.js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { mapSite } from "./crawl.js";
import { specFromOpenSearch } from "./opensearch.js";
import { mapLimit } from "./http.js";
import { apisGuruCandidates, slugFor } from "./scout.js";
import { CURATED, curatedSpec } from "./curated.js";
import { research } from "./research.js";
import { portalCandidates, portalSpec } from "./portals.js";
import { mcpSkillFiles, mcpSlug, screenRegistry, type ServerVerdict } from "./mcp-registry.js";
import { readIndex, writeIndex } from "./skill.js";

/**
 * Site agent CLI
 *   pnpm agent scout [--limit N] [--concurrency C] [--match text]   find open-API sites, test them, write skills
 *   pnpm agent mcp [--limit N]                                     MCP servers from the official registry, screened for malware and injection
 *   pnpm agent feed-discover [--shard i/n]                         Organisations on the verified lists whose own website publishes a news feed (RSS or Atom)
 *   pnpm agent portals [--limit N] [--match text]                  City and government open-data portals (OpenDataSoft, CKAN): one template, live-tested per portal
 *   pnpm agent research [--budget USD] [--limit N]                  Claude reads docs of free keyless APIs; live tests decide (spend capped across runs)
 *   pnpm agent map <url> [--pages N]                                 map one website (robots, pages, forms, API docs)
 *   pnpm agent learn <spec-url> [--slug s] [--homepage url]          learn one site from its API description
 *   pnpm agent crawl [--max-sites N] [--concurrency C]               crawl the web from seeds/sites.txt, following links to new sites
 * Both remember progress in skills/_state.json: scout skips sites checked in the last --recheck-days (30),
 * crawl resumes from the previous frontier and skips sites crawled in the last --revisit-days (30).
 * --max-minutes N stops starting new sites after N minutes (for scheduled runs).
 * Output: skills/ at the repository root (override with --out).
 */
const args = process.argv.slice(2);
const cmd = args[0];
const flag = (n: string, d?: string) => (args.indexOf(`--${n}`) >= 0 ? args[args.indexOf(`--${n}`) + 1] : d);

function repoRoot(): string {
  let d = process.cwd();
  for (let i = 0; i < 6; i++) {
    if (existsSync(join(d, "pnpm-workspace.yaml"))) return d;
    d = dirname(d);
  }
  return process.cwd();
}
const outDir = resolve(flag("out") ?? join(repoRoot(), "skills"));

/**
 * Progress kept between runs (skills/_state.json), so scheduled runs move forward instead of
 * re-checking the same sites: which candidates were checked when, which sites were crawled,
 * and the crawl frontier left over for next time.
 */
interface AgentState {
  checked: Record<string, string>;
  visited: Record<string, string>;
  frontier: string[];
}
const statePath = () => join(outDir, "_state.json");
function readState(): AgentState {
  try {
    const s = JSON.parse(readFileSync(statePath(), "utf8")) as Partial<AgentState>;
    return { checked: s.checked ?? {}, visited: s.visited ?? {}, frontier: s.frontier ?? [] };
  } catch {
    return { checked: {}, visited: {}, frontier: [] };
  }
}
function writeState(st: AgentState) {
  const cutoff = Date.now() - 180 * 86_400_000; // forget very old entries so the file stays small
  const prune = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).filter(([, d]) => Date.parse(d) > cutoff).sort());
  writeFileSync(statePath(), `${JSON.stringify({ checked: prune(st.checked), visited: prune(st.visited), frontier: st.frontier.slice(0, 5000) }, null, 1)}\n`);
}
const recentlyDone = (m: Record<string, string>, key: string, days: number) => !!m[key] && Date.now() - Date.parse(m[key]!) < days * 86_400_000;
/** Stop starting new work after --max-minutes (default: no limit). */
const deadline = Date.now() + Number(flag("max-minutes", "0")) * 60_000;
const outOfTime = () => Number(flag("max-minutes", "0")) > 0 && Date.now() > deadline;

function log(o: Outcome, i: number, n: number) {
  const tag = o.status === "learned" ? `\x1b[32mlearned ${o.actions}\x1b[0m` : `\x1b[2mskipped\x1b[0m`;
  console.log(`[${i + 1}/${n}] ${o.slug.padEnd(40)} ${tag}${o.status === "skipped" ? `  ${o.reason}` : ""}`);
}

async function main() {
  if (cmd === "map") {
    const url = args[1];
    if (!url) throw new Error("usage: map <url>");
    console.log(JSON.stringify(await mapSite(url, { maxPages: Number(flag("pages", "10")) }), null, 2));
    return;
  }

  if (cmd === "research") {
    // Claude reads docs of free keyless APIs and writes descriptions; live tests decide what is kept.
    if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) throw new Error("research needs ANTHROPIC_API_KEY");
    const index = readIndex(outDir);
    const knownHosts = new Set(index.flatMap((e) => [e.apiBase, e.homepage].filter((u): u is string => !!u).map((u) => new URL(u).hostname)));
    const r = await research({
      outDir,
      budgetUsd: Number(flag("budget", "25")),
      limit: Number(flag("limit", "2000")),
      concurrency: Number(flag("concurrency", "4")),
      knownHosts,
      ...(Number(flag("max-minutes", "0")) > 0 ? { stopAt: deadline } : {}),
      onOutcome: log,
    });
    for (const o of r.learned) if (o.status === "learned") index.push(o.entry);
    writeIndex(outDir, index);
    return;
  }
  if (cmd === "mcp") {
    // Hosted MCP servers from the official registry, screened (see mcp-registry.ts). Nothing is downloaded or run.
    const dir = join(outDir, "_mcp");
    mkdirSync(dir, { recursive: true });
    const prevPath = join(dir, "servers.json");
    // servers.json is a slim index (name, url, tools hash). The full description of each server lives in its skills/mcp-*/mcp.json.
    const prev = existsSync(prevPath) ? (JSON.parse(readFileSync(prevPath, "utf8")) as { servers: Array<{ name: string; url: string; toolsHash: string }> }).servers : [];
    const prevHash = new Map(prev.map((s) => [s.name, s.toolsHash]));
    const r = await screenRegistry({
      ...(flag("limit") ? { limit: Number(flag("limit")) } : {}),
      concurrency: Number(flag("concurrency", "16")),
      ...(Number(flag("max-minutes", "0")) > 0 ? { stopAt: deadline } : {}),
      onVerdict: (v, i, n) => {
        if (v.status === "accepted") console.log(`[${i + 1}/${n}] ${v.name.padEnd(48)} accepted ${v.tools.filter((t) => t.verified).length}/${v.tools.length} tools verified`);
        else if (v.danger) console.log(`[${i + 1}/${n}] ${v.name.padEnd(48)} DANGER   ${v.reason}`);
      },
    });
    const accepted = r.verdicts.filter((v): v is Extract<ServerVerdict, { status: "accepted" }> => v.status === "accepted");
    // Servers that dropped out of this run (unreachable today, or not reached before the time limit) keep their last
    // good screening and their folder, unless flagged dangerous now.
    const seen = new Set(r.verdicts.map((v) => v.name));
    const carried = prev.filter((p) => !seen.has(p.name) && existsSync(join(outDir, mcpSlug(p.name), "mcp.json")));
    const changed = accepted.filter((a) => prevHash.has(a.name) && prevHash.get(a.name) !== a.toolsHash).map((a) => a.name);
    const rejected = r.verdicts.filter((v): v is Extract<ServerVerdict, { status: "rejected" }> => v.status === "rejected");
    const reasons: Record<string, number> = {};
    for (const v of rejected) reasons[v.reason.replace(/".*?"/g, "…").replace(/\(.*\)/, "").trim()] = (reasons[v.reason.replace(/".*?"/g, "…").replace(/\(.*\)/, "").trim()] ?? 0) + 1;
    const dangerous = new Set(rejected.filter((v) => v.danger).map((v) => v.name));
    const publish = accepted.filter((k) => !dangerous.has(k.name) && k.tools.some((t) => t.verified));
    const onFile = [...publish.map((v) => ({ name: v.name, url: v.url, toolsHash: v.toolsHash })), ...carried].sort((a, b) => a.name.localeCompare(b.name));
    writeFileSync(prevPath, `${JSON.stringify({ generatedAt: new Date().toISOString(), servers: onFile })}\n`);
    writeFileSync(
      join(dir, "report.json"),
      `${JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          registryServers: r.total,
          screened: r.verdicts.length,
          threatDomains: r.threatDomains,
          accepted: accepted.length,
          verifiedTools: accepted.reduce((n, s) => n + s.tools.filter((t) => t.verified).length, 0),
          toolDefinitionsChanged: changed,
          dangerous: rejected.filter((v) => v.danger).map((v) => ({ name: v.name, url: v.url, reason: v.reason })),
          rejectedByReason: Object.fromEntries(Object.entries(reasons).sort((a, b) => b[1] - a[1]).slice(0, 25)),
        },
        null,
        1,
      )}\n`,
    );
    // Publish to the skill library: one folder per accepted server; folders of dropped or dangerous servers are removed.
    const keepSlugs = new Set(onFile.map((k) => mcpSlug(k.name)));
    let index = readIndex(outDir).filter((e) => !e.slug.startsWith("mcp-") || keepSlugs.has(e.slug));
    for (const d of readdirSync(outDir)) if (d.startsWith("mcp-") && !keepSlugs.has(d)) rmSync(join(outDir, d), { recursive: true, force: true });
    for (const v of publish) {
      const f = mcpSkillFiles(v);
      mkdirSync(join(outDir, f.slug), { recursive: true });
      writeFileSync(join(outDir, f.slug, "skill.json"), `${JSON.stringify(f.skill, null, 2)}\n`);
      writeFileSync(join(outDir, f.slug, "mcp.json"), `${JSON.stringify(f.mcp, null, 2)}\n`);
      writeFileSync(join(outDir, f.slug, "SKILL.md"), f.md);
      index = [...index.filter((e) => e.slug !== f.slug), f.entry];
    }
    writeIndex(outDir, index);
    console.log(`${r.verdicts.length} screened, ${accepted.length} accepted, ${rejected.filter((v) => v.danger).length} flagged dangerous; ${onFile.length} servers on file`);
    return;
  }
  if (cmd === "arcgis-discover") {
    // Find more US organisations publishing on ArcGIS (a different slice of searches each day).
    const { discoverArcgis } = await import("./arcgis.js");
    const r = await discoverArcgis({ queries: Number(flag("queries", "40")), pages: Number(flag("pages", "5")), offset: Number(flag("offset", "0")), ...(Number(flag("max-minutes", "0")) > 0 ? { stopAt: deadline } : {}) });
    console.log(`asked ${r.asked} searches, saw ${r.found} organisations, added ${r.added} new ones (${r.total} on the list)`);
    return;
  }
  if (cmd === "wp-discover") {
    // Find official US government and university websites with an open WordPress search interface.
    const { discoverWordpress } = await import("./wordpress.js");
    // --world --shard 3/60: a bulk run over organisations worldwide, split between machines.
    const [shardIndex, shardOf] = String(flag("shard", "")).split("/").map(Number);
    const packedSlugs = (await import("./pack.js")).readPacked(outDir).map((x) => x.s);
    const r = await discoverWordpress({
      slice: Number(flag("slice", "3000")),
      offset: Number(flag("offset", "0")),
      concurrency: Number(flag("concurrency", "100")),
      known: [...packedSlugs, ...(await import("./screen.js")).blockedSlugs()],
      ...(args.includes("--world") ? { world: true } : {}),
      ...(shardOf && shardOf > 0 && Number.isInteger(shardIndex) ? { shard: { index: shardIndex!, of: shardOf } } : {}),
      ...(flag("kinds", "") ? { kinds: String(flag("kinds", "")).split(",") } : {}),
      ...(Number(flag("max-minutes", "0")) > 0 ? { stopAt: deadline } : {}),
    });
    console.log(`checked ${r.checked} institutions, added ${r.added} new sites (${r.total} on the list)`);
    return;
  }
  if (cmd === "feed-discover") {
    // Find organisations on the verified lists whose own website publishes a news feed (see feeds.ts).
    const { discoverFeeds } = await import("./feeds.js");
    const [shardIndex, shardOf] = String(flag("shard", "")).split("/").map(Number);
    const packed = (await import("./pack.js")).readPacked(outDir);
    const r = await discoverFeeds({
      concurrency: Number(flag("concurrency", "60")),
      // What the library already has (under any interface) and what the blocklists removed is not checked again.
      known: [...packed.map((x) => x.s), ...readIndex(outDir).map((e) => e.slug), ...(await import("./screen.js")).blockedSlugs()],
      ...(shardOf && shardOf > 0 && Number.isInteger(shardIndex) ? { shard: { index: shardIndex!, of: shardOf } } : {}),
      ...(flag("limit") ? { limit: Number(flag("limit")) } : {}),
      ...(Number(flag("max-minutes", "0")) > 0 ? { stopAt: deadline } : {}),
    });
    console.log(`checked ${r.checked} organisations, added ${r.added} sites with a news feed (${r.total} on the list)`);
    for (const [why, n] of Object.entries(r.reasons).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(7)}  ${why}`);
    return;
  }
  if (cmd === "portals") {
    // Open-data portals: every portal on a platform shares one API, so one template covers them all.
    const index = readIndex(outDir);
    const knownHosts = new Set(index.flatMap((e) => [e.apiBase, e.homepage].filter((u): u is string => !!u).map((u) => new URL(u).hostname)));
    const match = flag("match");
    const blockedPortals = (await import("./screen.js")).blockedSlugs();
    // Packed sites are in the library too: they count as known, and are not learned twice.
    for (const site of (await import("./pack.js")).readPacked(outDir)) {
      blockedPortals.add(site.s);
      knownHosts.add(new URL(site.o).hostname);
    }
    let candidates = (await portalCandidates()).filter((c) => !blockedPortals.has(c.slug)).filter((c) => ((c.platform === "wordpress" || c.platform === "feed") && knownHosts.has(new URL(c.origin).hostname) && !index.some((e) => e.slug === c.slug) ? false : c.platform === "arcgis" || c.platform === "wordpress" || c.platform === "feed" ? !args.includes("--new") || !index.some((e) => e.slug === c.slug) : !knownHosts.has(new URL(c.origin).hostname) || index.some((e) => e.slug === c.slug)));
    if (match) candidates = candidates.filter((c) => c.origin.includes(match));
    const platform = flag("platform");
    if (platform) candidates = candidates.filter((c) => c.platform === platform);
    const not = flag("not");
    if (not) candidates = candidates.filter((c) => !not.split(",").includes(c.platform));
    const prefix = flag("prefix");
    if (prefix) candidates = candidates.filter((c) => c.slug.startsWith(prefix));
    candidates = candidates.slice(0, Number(flag("limit", "2000")));
    console.log(`${candidates.length} open-data portals to check`);
    let done = 0;
    await mapLimit(candidates, Number(flag("concurrency", "12")), async (c) => {
      if (outOfTime()) return;
      let o: Outcome;
      const built = await portalSpec(c).catch((e: Error) => `agent error: ${e.message.slice(0, 100)}`);
      if (typeof built === "string") o = { status: "skipped", slug: c.slug, reason: built };
      else
        o = await learnSite({ slug: c.slug, specUrl: c.apiBase, prebuilt: built.spec, categories: [], category: c.category ?? "government", homepage: c.origin, source: "portal" }, outDir, { mapPages: c.platform === "arcgis" || c.platform === "wordpress" || c.platform === "feed" ? 0 : 1 }).catch(
          (e: Error): Outcome => ({ status: "skipped", slug: c.slug, reason: `agent error: ${e.message.slice(0, 100)}` }),
        );
      if (o.status === "learned" && c.platform === "arcgis" && o.entry.actions < 2) {
        // A list of services with no readable data behind it is not useful to anyone.
        (await import("node:fs")).rmSync(join(outDir, c.slug), { recursive: true, force: true });
        o = { status: "skipped", slug: c.slug, reason: "only one action passed live testing" };
      }
      log(o, done++, candidates.length);
      if (o.status === "learned") {
        const at = index.findIndex((e) => e.slug === o.entry.slug);
        if (at >= 0) index[at] = o.entry;
        else index.push(o.entry);
        if (done % 20 === 0) writeIndex(outDir, index);
      }
    });
    writeIndex(outDir, index);
    return;
  }
  if (cmd === "curate") {
    // Re-learn and re-test the hand-picked useful sites (packages/site-agent/src/curated.ts).
    const index = readIndex(outDir);
    const only = flag("match");
    // --new: only sites that are not in the library yet (used after adding entries).
    const have = new Set(index.map((e) => e.slug));
    const { blockedSlugs } = await import("./screen.js");
    const blocked = blockedSlugs();
    const sites = (only ? CURATED.filter((s) => s.slug.includes(only)) : CURATED).filter((s) => !blocked.has(s.slug) && (!args.includes("--new") || !have.has(s.slug)));
    let done = 0;
    // Different sites are different hosts, so a few can be tested side by side (each host is still paced on its own).
    await mapLimit(sites, Number(flag("concurrency", "6")), async (site) => {
      const o = await learnSite({ slug: site.slug, specUrl: site.homepage, prebuilt: curatedSpec(site), categories: [], category: site.category, homepage: site.homepage, source: "curated" }, outDir).catch(
        (e: Error): Outcome => ({ status: "skipped", slug: site.slug, reason: `agent error: ${e.message.slice(0, 100)}` }),
      );
      log(o, done++, sites.length);
      if (o.status === "learned") {
        const at = index.findIndex((e) => e.slug === o.entry.slug);
        if (at >= 0) index[at] = o.entry;
        else index.push(o.entry);
      }
    });
    writeIndex(outDir, index);
    return;
  }

  if (cmd === "learn") {
    const specUrl = args[1];
    if (!specUrl) throw new Error("usage: learn <spec-url>");
    const slug = flag("slug") ?? slugFor(new URL(specUrl).hostname);
    const o = await learnSite({ slug, specUrl, categories: (flag("categories") ?? "").split(",").filter(Boolean), homepage: flag("homepage") ?? new URL(specUrl).origin, source: "site" }, outDir);
    log(o, 0, 1);
    if (o.status === "learned") writeIndex(outDir, [...readIndex(outDir), o.entry]);
    return;
  }

  if (cmd === "scout") {
    const started = Date.now();
    const match = flag("match")?.toLowerCase();
    let candidates = await apisGuruCandidates();
    if (match) candidates = candidates.filter((c) => c.slug.includes(match) || c.title.toLowerCase().includes(match));
    const limit = Number(flag("limit", "100000"));
    const state = readState();
    const recheckDays = Number(flag("recheck-days", "30"));
    const total = candidates.length;
    candidates = candidates.filter((c) => !recentlyDone(state.checked, c.slug, recheckDays));
    const recent = total - candidates.length;
    candidates = candidates.slice(0, limit);
    console.log(`scouting ${candidates.length} candidate sites (${recent} skipped: checked in the last ${recheckDays} days) → ${outDir}`);
    mkdirSync(outDir, { recursive: true });
    const index = readIndex(outDir);
    const outcomes = await mapLimit(candidates, Number(flag("concurrency", "24")), async (c, i): Promise<Outcome> => {
      if (outOfTime()) return { status: "skipped", slug: c.slug, reason: "time budget reached" };
      state.checked[c.slug] = new Date().toISOString();
      const o = await learnSite({ slug: c.slug, specUrl: c.specUrl, categories: c.categories, homepage: c.homepage, source: "apis.guru" }, outDir).catch(
        (e: Error): Outcome => ({ status: "skipped", slug: c.slug, reason: `agent error: ${e.message.slice(0, 100)}` }),
      );
      log(o, i, candidates.length);
      if (o.status === "learned") {
        index.push(o.entry);
        writeIndex(outDir, index); // keep progress if interrupted
      }
      return o;
    });
    writeIndex(outDir, index);
    for (const o of outcomes) if (o.status === "skipped" && o.reason === "time budget reached") delete state.checked[o.slug];
    writeState(state);
    const learned = outcomes.filter((o) => o.status === "learned");
    const reasons: Record<string, number> = {};
    for (const o of outcomes) if (o.status === "skipped") {
      const r = o.reason.replace(/\(.*?\)|HTTP \d+|[`'"].*?[`'"]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
      reasons[r] = (reasons[r] ?? 0) + 1;
    }
    const report = {
      finishedAt: new Date().toISOString(),
      minutes: Math.round((Date.now() - started) / 6000) / 10,
      candidates: candidates.length,
      sitesLearned: learned.length,
      actionsLearned: learned.reduce((s, o) => s + (o.status === "learned" ? o.actions : 0), 0),
      skippedBecause: Object.fromEntries(Object.entries(reasons).sort((a, b) => b[1] - a[1]).slice(0, 25)),
    };
    writeFileSync(join(outDir, "_last-run.json"), `${JSON.stringify(report, null, 2)}\n`);
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  if (cmd === "crawl") {
    const started = Date.now();
    const maxSites = Number(flag("max-sites", "400"));
    const seedFile = flag("seeds") ?? join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "sites.txt");
    const seeds = readFileSync(seedFile, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    // Skip giant platforms: their robots.txt and terms don't allow automated agents, and they rarely publish keyless APIs.
    const SKIP = /(facebook|twitter|x\.com|instagram|linkedin|youtube|google|tiktok|pinterest|amazon|apple\.com|microsoft|cloudflare|doubleclick|addthis|sharethis|gravatar|gstatic|w3\.org|schema\.org|creativecommons)/i;
    const state = readState();
    const revisitDays = Number(flag("revisit-days", "30"));
    const frontier: string[] = [];
    const seen = new Set<string>();
    const later = new Set<string>(); // found this run but over the limit: next run starts here
    const push = (u: string) => {
      try {
        const o = new URL(u).origin;
        if (seen.has(o) || SKIP.test(o) || recentlyDone(state.visited, o, revisitDays)) return;
        seen.add(o);
        if (frontier.length < maxSites) frontier.push(o);
        else if (later.size < 5000) later.add(o);
      } catch {
        /* ignore */
      }
    };
    // Continue where the last run stopped, then the seed list (seeds already crawled recently are skipped).
    state.frontier.forEach(push);
    seeds.forEach(push);
    mkdirSync(outDir, { recursive: true });
    const index = readIndex(outDir);
    const known = new Set(index.map((e) => e.slug));
    const stats = { sitesMapped: 0, specsFound: 0, openSearchFound: 0, sitesLearned: 0, actionsLearned: 0 };
    let cursor = 0;
    let active = 0;
    const worker = async () => {
      for (;;) {
        if (cursor >= frontier.length) {
          if (active === 0) return; // nothing queued and nobody can add more
          await new Promise((r) => setTimeout(r, 300));
          continue;
        }
        if (outOfTime()) {
          for (const o of frontier.slice(cursor)) later.add(o);
          cursor = frontier.length;
          continue;
        }
        const origin = frontier[cursor++]!;
        state.visited[origin] = new Date().toISOString();
        active++;
        try {
          await visit(origin);
        } finally {
          active--;
        }
      }
    };
    const visit = async (origin: string) => {
      {
        let map;
        try {
          map = await mapSite(origin, { maxPages: 4 });
        } catch {
          return;
        }
        stats.sitesMapped++;
        map.external.forEach(push);
        const jobs: Array<Parameters<typeof learnSite>[0]> = [];
        for (const specUrl of map.apiSpecs.slice(0, 3)) {
          stats.specsFound++;
          jobs.push({ slug: slugFor(new URL(specUrl).hostname + (map.apiSpecs.length > 1 ? `-${new URL(specUrl).pathname}` : "")), specUrl, categories: [], homepage: origin, source: "site" });
        }
        for (const osd of map.openSearch.slice(0, 1)) {
          const spec = await specFromOpenSearch(osd).catch(() => null);
          if (!spec) continue;
          stats.openSearchFound++;
          jobs.push({ slug: slugFor(`${new URL(origin).hostname}-search`), specUrl: osd, prebuilt: spec, categories: ["search"], homepage: origin, source: "site" });
        }
        for (const job of jobs) {
          if (known.has(job.slug)) continue;
          known.add(job.slug);
          const o = await learnSite(job, outDir).catch((e: Error): Outcome => ({ status: "skipped", slug: job.slug, reason: e.message }));
          log(o, stats.sitesMapped - 1, frontier.length);
          if (o.status === "learned") {
            stats.sitesLearned++;
            stats.actionsLearned += o.actions;
            index.push(o.entry);
            writeIndex(outDir, index);
          }
        }
        if (stats.sitesMapped % 25 === 0) console.log(`  mapped ${stats.sitesMapped} sites, frontier ${frontier.length}, learned ${stats.sitesLearned}`);
      }
    };
    await Promise.all(Array.from({ length: Number(flag("concurrency", "32")) }, worker));
    writeIndex(outDir, index);
    for (const o of frontier.slice(cursor)) later.add(o);
    state.frontier = [...later].filter((o) => !recentlyDone(state.visited, o, revisitDays));
    writeState(state);
    const report = { finishedAt: new Date().toISOString(), minutes: Math.round((Date.now() - started) / 6000) / 10, ...stats, frontier: frontier.length, queuedForNextRun: state.frontier.length };
    writeFileSync(join(outDir, "_last-crawl.json"), `${JSON.stringify(report, null, 2)}\n`);
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  if (cmd === "pack") {
    // Store sites that share one interface as one line each instead of three files each.
    const { packLibrary } = await import("./pack.js");
    const r = packLibrary(outDir);
    console.log(`packed ${r.packed} sites (${r.kept} did not fit the shared shape and stay as files); ${r.total} packed in all`);
    return;
  }
  if (cmd === "screen") {
    // Check every site's hosts against open malware and phishing blocklists and remove any that are listed.
    const { screenLibrary } = await import("./screen.js");
    const r = await screenLibrary(outDir, { dryRun: args.includes("--dry-run") });
    for (const x of r.removed) console.log(`  ${args.includes("--dry-run") ? "listed" : "removed"} ${x.slug} (${x.host} on ${x.list})`);
    console.log(`checked against ${r.lists} lists (${r.entries} entries): ${r.removed.length} sites ${args.includes("--dry-run") ? "listed" : "removed"}`);
    return;
  }
  if (cmd === "bulk-new") {
    // After a bulk shard has run: write the packed sites this machine added (those not in --before) to --to.
    const { readPacked } = await import("./pack.js");
    const before = new Set(readFileSync(String(flag("before")), "utf8").split("\n").filter(Boolean).map((l) => (JSON.parse(l) as { s: string }).s));
    const added = readPacked(outDir).filter((x) => !before.has(x.s));
    writeFileSync(String(flag("to")), added.map((x) => JSON.stringify(x)).join("\n") + (added.length ? "\n" : ""));
    console.log(`${added.length} new sites written`);
    return;
  }
  if (cmd === "bulk-merge") {
    // Add the sites found by every bulk shard (one .jsonl file each under --from) to the packed library.
    const { readPacked, writePacked } = await import("./pack.js");
    const { blockedSlugs } = await import("./screen.js");
    const blocked = blockedSlugs();
    const sites = readPacked(outDir);
    const have = new Set([...sites.map((x) => x.s), ...readIndex(outDir).map((e) => e.slug)]);
    const hosts = new Set([...sites.map((x) => x.o), ...readIndex(outDir).flatMap((e) => [e.apiBase, e.homepage].filter((u): u is string => !!u))].map((u) => new URL(u).hostname.replace(/^www\./, "")));
    // Action keys are built from this stem, so two sites may not share one (the same organisation on two domains).
    const stems = new Set(sites.map((x) => `${x.c}.${x.k}`));
    // Adult, gambling, drug-related, vaping and weapons sites are left out of the library: what is lawful differs between countries.
    const unwanted = /porn|xxx|brothel|escort|erotic|erotisch|fetish|hentai|strip ?club|casino|betting|poker|gambl|cannabis|sexarbeit|sexshop|sex ?toy|adult (talent|entertain|film|video|store)|bdsm|swinger|boudoir|naturis[tm]|nudis[tm]|tantra ?mass|laufhaus|\bfkk\b|sauna ?club|love ?h[oô]tel|stripper|kinky|\bsexy\b|gentlem[ae]n'?s club|kratom|marijuana|dispensary|\bweed (club|shop)|\bhemp\b|\bthc\b.*(shop|store)|\bvape|e-?cig|\bguns\b|firearms?|ammunition|sportsbook|bookmaker|torrent(s|z)?\b.*(download|movie)/i;
    // "CBD" is also the business district of Australian and New Zealand cities.
    const cbd = (t: string) => /\bcbd\b/i.test(t) && !/melbourne|sydney|brisbane|perth|adelaide|auckland|campus|dent|clinic/i.test(t);
    let added = 0;
    const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith(".jsonl") ? [join(d, e.name)] : []));
    for (const file of walk(String(flag("from")))) {
      for (const line of readFileSync(file, "utf8").split("\n")) {
        if (!line) continue;
        let x: import("@iae/integrations").PackedSite;
        try {
          x = JSON.parse(line) as import("@iae/integrations").PackedSite;
        } catch {
          continue;
        }
        // Only what a shard is meant to produce: a named organisation, an https origin, at least one tested action.
        if (typeof x.s !== "string" || !/^org-[a-z0-9-]{1,60}$/.test(x.s) || typeof x.n !== "string" || !x.n || typeof x.o !== "string" || !/^https:\/\/[a-z0-9.-]+$/.test(x.o) || !Array.isArray(x.a) || !x.a.length) continue;
        // A news-feed line names the feed's address on that site, and nothing else.
        if (x.f !== undefined && (typeof x.f !== "string" || !/^\/[A-Za-z0-9\-._~/%?=&+,;:@]{0,118}$/.test(x.f) || x.a.length !== 1 || x.a[0] !== "latestUpdates")) continue;
        const host = new URL(x.o).hostname.replace(/^www\./, "");
        if (unwanted.test(host) || unwanted.test(x.n) || cbd(x.n)) continue;
        if (have.has(x.s) || hosts.has(host) || blocked.has(x.s) || typeof x.k !== "string" || stems.has(`${x.c}.${x.k}`)) continue;
        have.add(x.s);
        stems.add(`${x.c}.${x.k}`);
        hosts.add(host);
        sites.push(x);
        added++;
      }
    }
    writePacked(outDir, sites);
    console.log(`added ${added} sites; ${sites.length} packed in all`);
    return;
  }
  if (cmd === "reindex") {
    const { readdirSync, rmSync } = await import("node:fs");
    const { PLACEHOLDER_HOST, LOW_VALUE_PATH } = await import("./learn.js");
    const entries = [];
    let pruned = 0;
    for (const d of readdirSync(outDir, { withFileTypes: true })) {
      const p = join(outDir, d.name, "skill.json");
      if (!d.isDirectory() || !existsSync(p)) continue;
      const m = JSON.parse(readFileSync(p, "utf8")) as import("./skill.js").SkillManifest;
      // Apply the current quality rules to skills learned by older agent versions.
      const keep = m.actions.filter((a) => !LOW_VALUE_PATH.test(a.path));
      const bad = !keep.length || PLACEHOLDER_HOST.test(new URL(m.apiBase).hostname) || /-ghes-/.test(m.slug);
      if (bad) {
        rmSync(join(outDir, d.name), { recursive: true, force: true });
        pruned++;
        continue;
      }
      if (keep.length !== m.actions.length && existsSync(join(outDir, d.name, "openapi.json"))) {
        const specPath = join(outDir, d.name, "openapi.json");
        const spec = JSON.parse(readFileSync(specPath, "utf8")) as { paths: Record<string, unknown> };
        for (const path of Object.keys(spec.paths)) if (LOW_VALUE_PATH.test(path)) delete spec.paths[path];
        writeFileSync(specPath, `${JSON.stringify(spec, null, 2)}\n`);
        m.actions = keep;
        writeFileSync(p, `${JSON.stringify(m, null, 2)}\n`);
      }
      entries.push({ slug: m.slug, name: m.name, category: m.category, homepage: m.homepage, apiBase: m.apiBase, actions: m.actions.length, generatedAt: m.generatedAt, ...(m.source.kind === "curated" ? { featured: true } : {}) });
    }
    writeIndex(outDir, entries);
    if (pruned) console.log(`removed ${pruned} skills that no longer meet the quality rules`);
    console.log(`indexed ${entries.length} skills, ${entries.reduce((s, e) => s + e.actions, 0)} actions`);
    return;
  }

  console.log("usage: scout | crawl | map <url> | learn <spec-url> | screen | pack | reindex");
}

main().catch((e: unknown) => {
  console.error(e);
  process.exit(1);
});
