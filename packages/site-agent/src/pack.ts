import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACKED_DIR, clearPackedCache, fromTemplate, loadPacked, toTemplate, type PackedSite } from "@iae/integrations";
import { readIndex, writeIndex } from "./skill.js";

const WP = "/wp-json/wp/v2";
const listFile = (dir: string) => join(dir, PACKED_DIR, "wordpress.jsonl");
const tplFile = (dir: string) => join(dir, PACKED_DIR, "wordpress.openapi.json");

/** Same content regardless of key order. */
const stable = (v: unknown): string =>
  Array.isArray(v) ? `[${v.map(stable).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`).join(",")}}` : JSON.stringify(v);

interface SkillJson { slug: string; name: string; description: string; category: string; homepage: string; apiBase: string; robots: string; generatedAt: string; source?: { kind?: string }; actions: Array<{ key: string; operationId: string }> }
type OpenApi = { info?: { version?: string }; paths?: Record<string, Record<string, { operationId?: string; parameters?: Array<{ name: string; example?: unknown; schema?: { example?: unknown; default?: unknown } }> }>> };

/** The one-line form of an institution-website skill, or null if it does not fit the shared shape. */
function describe(skill: SkillJson, openapi: OpenApi): PackedSite | null {
  if (skill.source?.kind !== "portal" || !skill.apiBase.endsWith(WP) || !skill.actions.length) return null;
  const lead = `The official website of ${skill.name}`;
  if (!skill.description.startsWith(lead)) return null;
  const rest = skill.description.slice(lead.length);
  const place = rest.startsWith(" (") && rest.includes("): ") ? rest.slice(2, rest.indexOf("): ")) : "";
  const mids = skill.actions.map((a) => a.key.split(".")[1] ?? "");
  const stem = (mids[0] ?? "").replace(/_[a-z0-9]+$/, "");
  if (!stem || !mids.every((m) => m.startsWith(`${stem}_`))) return null;
  const search = openapi.paths?.["/search"]?.get?.parameters?.find((p) => p.name === "search");
  const word = String(search?.example ?? search?.schema?.example ?? search?.schema?.default ?? "");
  return { s: skill.slug, n: skill.name, c: skill.category, o: skill.apiBase.slice(0, -WP.length), p: place, w: word, r: skill.robots, t: skill.generatedAt, k: stem, a: skill.actions.map((a) => a.operationId), ...(openapi.info?.version ? { v: openapi.info.version } : {}) };
}

export function readPacked(dir: string): PackedSite[] {
  clearPackedCache();
  return [...loadPacked(dir).sites.values()].map((x) => x.site);
}

export function writePacked(dir: string, sites: PackedSite[]): void {
  mkdirSync(join(dir, PACKED_DIR), { recursive: true });
  const unique = [...new Map(sites.map((s) => [s.s, s])).values()].sort((a, b) => a.s.localeCompare(b.s));
  writeFileSync(listFile(dir), unique.map((s) => JSON.stringify(s)).join("\n") + (unique.length ? "\n" : ""));
  clearPackedCache();
}

/**
 * Move institution-website skills from three files each into one line each. A skill is only moved when
 * unpacking its line reproduces its openapi.json exactly; anything else stays as files.
 */
export function packLibrary(dir: string): { packed: number; kept: number; total: number } {
  const index = readIndex(dir);
  const sites = existsSync(listFile(dir)) ? readPacked(dir) : [];
  let template: unknown = existsSync(tplFile(dir)) ? JSON.parse(readFileSync(tplFile(dir), "utf8")) : null;
  const load = (slug: string): { skill: SkillJson; openapi: OpenApi } | null => {
    const a = join(dir, slug, "skill.json");
    const b = join(dir, slug, "openapi.json");
    return existsSync(a) && existsSync(b) ? { skill: JSON.parse(readFileSync(a, "utf8")) as SkillJson, openapi: JSON.parse(readFileSync(b, "utf8")) as OpenApi } : null;
  };
  if (!template) {
    // The template comes from a site with every operation, a place and a search word, so each token appears in it.
    for (const e of index) {
      const f = load(e.slug);
      const d = f && describe(f.skill, f.openapi);
      if (!f || !d || d.a.length < 3 || !d.p || !d.w || d.n.includes(d.w) || d.p.includes(d.n)) continue;
      const t = toTemplate(f.openapi, d);
      if (stable(fromTemplate(t, d)) !== stable(f.openapi)) continue;
      template = t;
      mkdirSync(join(dir, PACKED_DIR), { recursive: true });
      writeFileSync(tplFile(dir), `${JSON.stringify(t, null, 2)}\n`);
      break;
    }
    if (!template) return { packed: 0, kept: 0, total: sites.length };
  }
  const moved = new Set<string>();
  let kept = 0;
  for (const e of index) {
    const f = load(e.slug);
    const d = f && describe(f.skill, f.openapi);
    if (!f || !d) continue;
    // The version is only written down when it is not the template's own.
    if (d.v === (template as OpenApi).info?.version) delete d.v;
    if (stable(fromTemplate(template, d)) !== stable(f.openapi)) {
      kept++;
      continue;
    }
    sites.push(d);
    moved.add(e.slug);
  }
  writePacked(dir, sites);
  for (const slug of moved) rmSync(join(dir, slug), { recursive: true, force: true });
  if (moved.size) writeIndex(dir, index.filter((e) => !moved.has(e.slug)));
  return { packed: moved.size, kept, total: readPacked(dir).length };
}
