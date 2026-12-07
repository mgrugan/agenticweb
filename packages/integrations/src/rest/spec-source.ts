import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { packedSpec } from "./packed.js";

/**
 * Specs can live in the repository's skill library instead of on the provider's server:
 * a service whose specUrl is `skill:<slug>` loads `skills/<slug>/openapi.json`.
 * The skill library is written by the site agent (packages/site-agent) and ships with every deploy.
 */
export const SKILL_SCHEME = "skill:";

export function isSkillSpec(specUrl: string | null | undefined): boolean {
  return typeof specUrl === "string" && specUrl.startsWith(SKILL_SCHEME);
}

let cachedDir: string | null | undefined;

/** SKILLS_DIR, or the nearest `skills/` directory above the working directory. */
export function skillsDir(): string | null {
  if (process.env.SKILLS_DIR) return resolve(process.env.SKILLS_DIR);
  if (cachedDir !== undefined) return cachedDir;
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    const candidate = join(dir, "skills");
    if (existsSync(join(candidate, "index.json"))) return (cachedDir = candidate);
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return (cachedDir = null);
}

export function loadSkillSpec(specUrl: string): unknown {
  const slug = specUrl.slice(SKILL_SCHEME.length);
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(slug)) throw new Error(`invalid skill reference ${specUrl}`);
  const dir = skillsDir();
  if (!dir) throw new Error("skill library not found (set SKILLS_DIR)");
  const file = join(dir, slug, "openapi.json");
  if (existsSync(file)) return JSON.parse(readFileSync(file, "utf8"));
  // Sites that share one interface are stored one line each (see packed.ts).
  const packed = packedSpec(dir, slug);
  if (packed) return packed;
  throw new Error(`skill ${slug} not found in the library`);
}

/** A skill that is a screened third-party MCP server keeps its tool list in `skills/<slug>/mcp.json`. */
export function loadSkillMcp(specUrl: string): unknown | null {
  const slug = specUrl.slice(SKILL_SCHEME.length);
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(slug)) throw new Error(`invalid skill reference ${specUrl}`);
  const dir = skillsDir();
  if (!dir) throw new Error("skill library not found (set SKILLS_DIR)");
  const p = join(dir, slug, "mcp.json");
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : null;
}
