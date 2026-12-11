import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import type { SiteMap } from "./crawl.js";
import type { LearnResult } from "./learn.js";
import type { ApiSpec } from "./spec.js";

export const AGENT_VERSION = "0.1.0";

/** skills/<slug>/skill.json: everything the agent learned about one site. */
export interface SkillManifest {
  slug: string;
  name: string;
  description: string;
  category: string;
  homepage: string | null;
  apiBase: string;
  source: { kind: "apis.guru" | "site" | "curated" | "researched" | "portal"; url: string };
  robots: string;
  map: Pick<SiteMap, "pages" | "forms" | "openSearch" | "apiSpecs" | "llmsTxt" | "skippedByRobots"> & { origin: string } | null;
  actions: Array<{
    key: string;
    name: string;
    description: string;
    method: "GET";
    path: string;
    operationId: string;
    inputs: Array<{ name: string; in: "path" | "query"; required: boolean; type: string; description?: string; enum?: string[] }>;
    testedWith: Record<string, unknown>;
    tests: Array<{ status: number; latencyMs: number; bytes: number }>;
    responseShape: string;
  }>;
  rejected: Array<{ operationId: string; path: string; reason: string }>;
  generatedAt: string;
  agentVersion: string;
}

export interface SkillIndexEntry {
  slug: string;
  name: string;
  category: string;
  homepage: string | null;
  apiBase: string;
  actions: number;
  generatedAt: string;
  /** Hand-picked, everyday-useful site: shown first to people. */
  featured?: boolean;
}

/** The OpenAPI document the engine executes from: only operations that passed live tests. */
function toOpenApi(m: SkillManifest, learn: LearnResult): Record<string, unknown> {
  const paths: Record<string, Record<string, unknown>> = {};
  for (const a of learn.learned) {
    const tested = a.testedWith;
    paths[a.op.path] = {
      get: {
        operationId: a.op.operationId,
        summary: a.name,
        description: a.description,
        tags: a.op.tags,
        "x-action-key": a.key,
        ...(a.op.format === "feed" ? { "x-response-format": "feed" } : {}),
        parameters: a.op.params
          .filter((p) => p.required || tested[p.name] !== undefined || a.op.params.length <= 8)
          .map((p) => ({
            name: p.name,
            in: p.in,
            required: p.required,
            ...(p.description ? { description: p.description } : {}),
            schema: { type: p.type === "array" ? "string" : p.type, ...(p.enum ? { enum: p.enum } : {}) },
            ...(tested[p.name] !== undefined ? { example: tested[p.name] } : {}),
          })),
        responses: { "200": { description: "OK", content: { "application/json": {} } } },
      },
    };
  }
  return {
    openapi: "3.0.3",
    info: { title: m.name, description: m.description, version: m.generatedAt.slice(0, 10), "x-generated-by": `site-agent ${AGENT_VERSION}`, "x-skill": m.slug },
    servers: [{ url: m.apiBase }],
    paths,
  };
}

function toMarkdown(m: SkillManifest): string {
  const lines = [
    `# ${m.name}`,
    "",
    m.description ? `${m.description.split("\n")[0]!.slice(0, 300)}` : "",
    "",
    `- **Category:** ${m.category}`,
    m.homepage ? `- **Website:** ${m.homepage}` : "",
    `- **API:** ${m.apiBase}`,
    `- **robots.txt:** ${m.robots}`,
    `- **Learned:** ${m.generatedAt.slice(0, 10)} by site-agent ${m.agentVersion}. No login or API key needed.`,
    "",
    "## Actions",
    "",
  ];
  for (const a of m.actions) {
    const avgMs = Math.round(a.tests.reduce((s, t) => s + t.latencyMs, 0) / Math.max(1, a.tests.length));
    lines.push(`### ${a.name}`, "", `\`${a.key}\` · \`GET ${a.path}\` · passed ${a.tests.length}/${a.tests.length} live tests, ~${avgMs} ms`, "");
    if (a.description && a.description !== a.name) lines.push(a.description, "");
    if (a.inputs.length) {
      lines.push("| Input | Required | Type | Tested with |", "|---|---|---|---|");
      for (const i of a.inputs) lines.push(`| \`${i.name}\` | ${i.required ? "yes" : "no"} | ${i.type}${i.enum ? ` (${i.enum.slice(0, 5).join(", ")}${i.enum.length > 5 ? ", …" : ""})` : ""} | ${a.testedWith[i.name] !== undefined ? `\`${JSON.stringify(a.testedWith[i.name])}\`` : ""} |`);
      lines.push("");
    }
    lines.push("Example:", "", "```json", JSON.stringify({ action: a.key, inputs: a.testedWith }, null, 2), "```", "");
  }
  if (m.map) {
    lines.push("## Site map", "", `Crawled ${m.map.pages.length} page(s) on ${m.map.origin}.`);
    if (m.map.forms.length) lines.push(`Forms found: ${m.map.forms.length} (${m.map.forms.filter((f) => f.looksLikeSearch).length} search).`);
    if (m.map.openSearch.length) lines.push(`OpenSearch: ${m.map.openSearch.join(", ")}`);
    if (m.map.llmsTxt) lines.push("Publishes llms.txt.");
    lines.push("");
  }
  if (m.rejected.length) {
    lines.push("## Not used", "", ...m.rejected.slice(0, 15).map((r) => `- \`${r.path}\`: ${r.reason}`), m.rejected.length > 15 ? `- …and ${m.rejected.length - 15} more` : "", "");
  }
  return lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n");
}

export function buildManifest(args: {
  slug: string;
  category: string;
  spec: ApiSpec;
  homepage: string | null;
  source: SkillManifest["source"];
  learn: LearnResult;
  map: SiteMap | null;
}): SkillManifest {
  const { spec, learn } = args;
  return {
    slug: args.slug,
    name: spec.title.replace(/\s+API$/i, "").trim() || args.slug,
    description: spec.description.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().slice(0, 600),
    category: args.category,
    homepage: args.homepage,
    apiBase: learn.baseUrl ?? spec.baseUrl!,
    source: args.source,
    robots: learn.robotsSummary,
    map: args.map ? { origin: args.map.origin, pages: args.map.pages, forms: args.map.forms.slice(0, 20), openSearch: args.map.openSearch, apiSpecs: args.map.apiSpecs, llmsTxt: args.map.llmsTxt, skippedByRobots: args.map.skippedByRobots.slice(0, 20) } : null,
    actions: learn.learned.map((a) => ({
      key: a.key,
      name: a.name,
      description: a.description,
      method: "GET",
      path: a.op.path,
      operationId: a.op.operationId,
      inputs: a.op.params.map((p) => ({ name: p.name, in: p.in, required: p.required, type: p.type, ...(p.description ? { description: p.description } : {}), ...(p.enum ? { enum: p.enum } : {}) })),
      testedWith: a.testedWith,
      tests: a.test.runs.map((r) => ({ status: r.status, latencyMs: r.latencyMs, bytes: r.bytes })),
      responseShape: a.test.shape.slice(0, 400),
    })),
    rejected: learn.rejected.slice(0, 50),
    generatedAt: new Date().toISOString(),
    agentVersion: AGENT_VERSION,
  };
}

export function writeSkill(dir: string, m: SkillManifest, learn: LearnResult): void {
  const d = join(dir, m.slug);
  mkdirSync(d, { recursive: true });
  writeFileSync(join(d, "openapi.json"), `${JSON.stringify(toOpenApi(m, learn), null, 2)}\n`);
  writeFileSync(join(d, "skill.json"), `${JSON.stringify(m, null, 2)}\n`);
  writeFileSync(join(d, "SKILL.md"), `${toMarkdown(m)}\n`);
}

export function readIndex(dir: string): SkillIndexEntry[] {
  const p = join(dir, "index.json");
  return existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as { skills: SkillIndexEntry[] }).skills : [];
}

export function writeIndex(dir: string, entries: SkillIndexEntry[]): void {
  mkdirSync(dir, { recursive: true });
  const skills = [...new Map(entries.map((e) => [e.slug, e])).values()].sort((a, b) => a.slug.localeCompare(b.slug));
  writeFileSync(join(dir, "index.json"), `${JSON.stringify({ generatedAt: new Date().toISOString(), agentVersion: AGENT_VERSION, skills }, null, 2)}\n`);
}
