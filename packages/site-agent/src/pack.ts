import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACKED_DIR, PACKED_KINDS, PACKED_PART_LINES, clearPackedCache, fromTemplate, loadPacked, packedFiles, packedKind, packedPartName, toTemplate, type PackedKind, type PackedSite } from "@iae/integrations";
import { readIndex, writeIndex } from "./skill.js";

const WP = "/wp-json/wp/v2";
const listFile = (dir: string, kind: PackedKind) => join(dir, PACKED_DIR, `${kind}.jsonl`);
const tplFile = (dir: string, kind: PackedKind) => join(dir, PACKED_DIR, `${kind}.openapi.json`);

/** Same content regardless of key order. */
const stable = (v: unknown): string =>
  Array.isArray(v) ? `[${v.map(stable).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`).join(",")}}` : JSON.stringify(v);

interface SkillJson { slug: string; name: string; description: string; category: string; homepage: string; apiBase: string; robots: string; generatedAt: string; source?: { kind?: string }; actions: Array<{ key: string; operationId: string }> }
type OpenApi = { info?: { version?: string }; paths?: Record<string, Record<string, { operationId?: string; "x-response-format"?: string; parameters?: Array<{ name: string; example?: unknown; schema?: { example?: unknown; default?: unknown } }> }>> };

/** The one-line form of an institution-website skill, or null if it does not fit the shared shape. */
function describe(skill: SkillJson, openapi: OpenApi): PackedSite | null {
  if (skill.source?.kind !== "portal" || !skill.actions.length) return null;
  // A news-feed site: one action, and its one path is the feed's address.
  const paths = Object.entries(openapi.paths ?? {});
  const feed = paths.length === 1 && paths[0]![1].get?.["x-response-format"] === "feed" && skill.actions.length === 1 ? paths[0]![0] : null;
  if (!feed && !skill.apiBase.endsWith(WP)) return null;
  const lead = `The official website of ${skill.name}`;
  if (!skill.description.startsWith(lead)) return null;
  const rest = skill.description.slice(lead.length);
  const place = rest.startsWith(" (") && rest.includes("): ") ? rest.slice(2, rest.indexOf("): ")) : "";
  const mids = skill.actions.map((a) => a.key.split(".")[1] ?? "");
  const stem = (mids[0] ?? "").replace(/_[a-z0-9]+$/, "");
  if (!stem || !mids.every((m) => m.startsWith(`${stem}_`))) return null;
  const search = openapi.paths?.["/search"]?.get?.parameters?.find((p) => p.name === "search");
  const word = String(search?.example ?? search?.schema?.example ?? search?.schema?.default ?? "");
  if (feed) return { s: skill.slug, n: skill.name, c: skill.category, o: skill.apiBase, p: place, w: "", r: skill.robots, t: skill.generatedAt, k: stem, a: skill.actions.map((a) => a.operationId), ...(openapi.info?.version ? { v: openapi.info.version } : {}), f: feed };
  return { s: skill.slug, n: skill.name, c: skill.category, o: skill.apiBase.slice(0, -WP.length), p: place, w: word, r: skill.robots, t: skill.generatedAt, k: stem, a: skill.actions.map((a) => a.operationId), ...(openapi.info?.version ? { v: openapi.info.version } : {}) };
}

export function readPacked(dir: string): PackedSite[] {
  clearPackedCache();
  return [...loadPacked(dir).sites.values()].map((x) => x.site);
}

/**
 * Write the packed library. Each kind is kept in files of at most `partLines` lines. A site stays in the file it
 * is already in and new sites go to the first file with room, so adding sites leaves the earlier files as they were.
 */
export function writePacked(dir: string, sites: PackedSite[], partLines = PACKED_PART_LINES): void {
  mkdirSync(join(dir, PACKED_DIR), { recursive: true });
  clearPackedCache();
  const was = new Map([...loadPacked(dir).sites].map(([slug, x]) => [slug, x.file]));
  const unique = [...new Map(sites.map((s) => [s.s, s])).values()].sort((a, b) => a.s.localeCompare(b.s));
  for (const kind of PACKED_KINDS) {
    const mine = unique.filter((s) => packedKind(s) === kind);
    const existing = packedFiles(dir, kind);
    // A kind with no sites and no file yet stays without one.
    if (!mine.length && !existing.length) continue;
    const parts = new Map<string, PackedSite[]>(existing.map((f) => [f, []]));
    if (!parts.has(packedPartName(kind, 1))) parts.set(packedPartName(kind, 1), []);
    const fresh: PackedSite[] = [];
    for (const s of mine) {
      const part = parts.get(was.get(s.s) ?? "");
      if (part && part.length < partLines) part.push(s);
      else fresh.push(s);
    }
    let n = 1;
    for (const s of fresh) {
      while ((parts.get(packedPartName(kind, n))?.length ?? 0) >= partLines) n++;
      const name = packedPartName(kind, n);
      if (!parts.has(name)) parts.set(name, []);
      parts.get(name)!.push(s);
    }
    for (const [name, list] of parts) {
      const file = join(dir, PACKED_DIR, name);
      // An emptied continuation file is removed; the first file of a kind stays, even when empty.
      if (!list.length && name !== packedPartName(kind, 1)) rmSync(file, { force: true });
      else writeFileSync(file, list.sort((a, b) => a.s.localeCompare(b.s)).map((s) => JSON.stringify(s)).join("\n") + (list.length ? "\n" : ""));
    }
  }
  clearPackedCache();
}

/**
 * Move institution-website skills from three files each into one line each. A skill is only moved when
 * unpacking its line reproduces its openapi.json exactly; anything else stays as files.
 */
export function packLibrary(dir: string): { packed: number; kept: number; total: number } {
  const index = readIndex(dir);
  const sites = PACKED_KINDS.some((k) => existsSync(listFile(dir, k))) ? readPacked(dir) : [];
  const load = (slug: string): { skill: SkillJson; openapi: OpenApi } | null => {
    const a = join(dir, slug, "skill.json");
    const b = join(dir, slug, "openapi.json");
    return existsSync(a) && existsSync(b) ? { skill: JSON.parse(readFileSync(a, "utf8")) as SkillJson, openapi: JSON.parse(readFileSync(b, "utf8")) as OpenApi } : null;
  };
  const found = index.flatMap((e) => {
    const f = load(e.slug);
    const d = f && describe(f.skill, f.openapi);
    return f && d ? [{ slug: e.slug, openapi: f.openapi, d }] : [];
  });
  const moved = new Set<string>();
  let kept = 0;
  for (const kind of PACKED_KINDS) {
    const mine = found.filter((x) => packedKind(x.d) === kind);
    let template: unknown = existsSync(tplFile(dir, kind)) ? JSON.parse(readFileSync(tplFile(dir, kind), "utf8")) : null;
    if (!template) {
      // The template comes from a site with every operation and a place (and, for site search, a search word), so each token appears in it.
      for (const { openapi, d } of mine) {
        if (!d.p || d.p.includes(d.n) || (kind === "wordpress" && (d.a.length < 3 || !d.w || d.n.includes(d.w)))) continue;
        const t = toTemplate(openapi, d);
        if (stable(fromTemplate(t, d)) !== stable(openapi)) continue;
        template = t;
        mkdirSync(join(dir, PACKED_DIR), { recursive: true });
        writeFileSync(tplFile(dir, kind), `${JSON.stringify(t, null, 2)}\n`);
        break;
      }
      if (!template) continue;
    }
    for (const { slug, openapi, d } of mine) {
      // The version is only written down when it is not the template's own.
      if (d.v === (template as OpenApi).info?.version) delete d.v;
      if (stable(fromTemplate(template, d)) !== stable(openapi)) {
        kept++;
        continue;
      }
      sites.push(d);
      moved.add(slug);
    }
  }
  writePacked(dir, sites);
  for (const slug of moved) rmSync(join(dir, slug), { recursive: true, force: true });
  if (moved.size) writeIndex(dir, index.filter((e) => !moved.has(e.slug)));
  return { packed: moved.size, kept, total: readPacked(dir).length };
}
