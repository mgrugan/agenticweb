import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { ActionDTO, ExecutionDTO } from "@iae/shared-types";
import { consumerKey, upstream } from "./upstream";

/**
 * Public, aggregated numbers for the landing pages: which websites are usable right now
 * and what a task costs here versus a frontier-model agent doing the same task.
 * Everything is computed from live API data, except the frontier estimate, whose
 * assumptions are returned alongside it so the page can show them.
 */

export interface SiteSummary {
  slug: string;
  name: string;
  category: string;
  homepage: string | null;
  actions: Array<{ key: string; name: string; description: string }>;
}

export interface ComparisonRow {
  id: string;
  label: string;
  kind: "frontier" | "engine";
  costUsd: number;
  seconds: number;
  tokens: number;
}

export interface PublicStats {
  generatedAt: string;
  sites: SiteSummary[];
  siteCount: number;
  actionCount: number;
  categories: string[];
  executions: { measured: number; avgCostUsd: number; avgSeconds: number; source: "measured" | "default" };
  frontier: { stepsPerTask: number; inputTokensPerStep: number; outputTokensPerStep: number; secondsPerStep: number; note: string };
  comparison: ComparisonRow[];
  savings: { vsModel: string; timesCheaper: number; percentLess: number; timesFaster: number; savedPer1000TasksUsd: number };
}

/** USD per million tokens (input, output). Published list prices. */
const MODELS = [
  { id: "claude-fable-5-2", label: "Fable 5.2", input: 8, output: 40 },
  { id: "claude-opus-5-5", label: "Opus 5.5", input: 4, output: 20 },
  { id: "claude-sonnet-5-5", label: "Sonnet 5.5", input: 2, output: 10 },
] as const;

/**
 * A frontier model doing a website task itself works in a loop: read the page, think,
 * act, read the result. These are deliberately middle-of-the-road figures for a short
 * lookup task with a browsing agent (prompt + page snapshot + history per step).
 */
const FRONTIER = { stepsPerTask: 8, inputTokensPerStep: 12_000, outputTokensPerStep: 800, secondsPerStep: 6 };

/** Used only until the engine has run enough real tasks to measure. */
const DEFAULT_ENGINE = { costUsd: 0.0002, seconds: 0.25 };

let cache: { at: number; value: PublicStats } | null = null;
const TTL_MS = 60_000;

function skillIndex(): Map<string, { name: string; homepage: string | null }> {
  const out = new Map<string, { name: string; homepage: string | null }>();
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    const p = join(dir, "skills", "index.json");
    if (existsSync(p)) {
      try {
        const idx = JSON.parse(readFileSync(p, "utf8")) as { skills: Array<{ slug: string; name: string; homepage: string | null }> };
        for (const s of idx.skills) out.set(s.slug, { name: s.name, homepage: s.homepage });
      } catch {
        /* unreadable index: fall back to slugs */
      }
      break;
    }
    dir = dirname(dir);
  }
  return out;
}

async function json<T>(path: string): Promise<T> {
  const res = await upstream("GET", path, consumerKey());
  if (!res.ok) throw new Error(`upstream ${path} responded ${res.status}`);
  return (await res.json()) as T;
}

async function allActiveActions(): Promise<ActionDTO[]> {
  const out: ActionDTO[] = [];
  for (let offset = 0; offset < 5000; offset += 200) {
    const page = await json<{ items: ActionDTO[]; total: number }>(`/v1/actions?status=active&limit=200&offset=${offset}`);
    out.push(...page.items);
    if (page.items.length < 200 || out.length >= page.total) break;
  }
  return out;
}

const titleCase = (slug: string) =>
  slug
    .split("-")
    .filter((w, i, a) => !(a.length > 1 && /^(com|org|net|io|gov|edu|co|info|dev|app|me|uk|api|www)$/.test(w)))
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ") || slug;

export async function publicStats(): Promise<PublicStats> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.value;

  const [actions, executions] = await Promise.all([
    allActiveActions(),
    json<{ items: ExecutionDTO[] }>("/v1/executions?status=VERIFIED_SUCCESS&limit=200").then((r) => r.items, () => [] as ExecutionDTO[]),
  ]);

  // Real websites only; the built-in demo sites are shown only when nothing real exists yet.
  const real = actions.filter((a) => !a.serviceSlug.startsWith("demo-"));
  const shown = real.length ? real : actions;
  const index = skillIndex();
  const bySite = new Map<string, SiteSummary>();
  for (const a of shown) {
    const meta = index.get(a.serviceSlug);
    const name = meta?.name ?? titleCase(a.serviceSlug);
    // One entry per website: a site that publishes its API description twice (e.g. JSON and YAML) is merged.
    const id = name.toLowerCase();
    const site = bySite.get(id) ?? { slug: a.serviceSlug, name, category: a.category, homepage: meta?.homepage ?? null, actions: [] };
    if (!site.actions.some((x) => x.name === a.name)) site.actions.push({ key: a.key, name: a.name, description: a.description });
    bySite.set(id, site);
  }
  const sites = [...bySite.values()].sort((x, y) => x.name.localeCompare(y.name));

  const timed = executions.filter((e) => e.durationMs !== null && e.costUsd >= 0) as Array<ExecutionDTO & { durationMs: number }>;
  const measured = timed.length >= 3;
  const engineCost = measured ? timed.reduce((s, e) => s + e.costUsd, 0) / timed.length : DEFAULT_ENGINE.costUsd;
  const engineSeconds = measured ? timed.reduce((s, e) => s + e.durationMs, 0) / timed.length / 1000 : DEFAULT_ENGINE.seconds;

  const tokensIn = FRONTIER.stepsPerTask * FRONTIER.inputTokensPerStep;
  const tokensOut = FRONTIER.stepsPerTask * FRONTIER.outputTokensPerStep;
  const frontierSeconds = FRONTIER.stepsPerTask * FRONTIER.secondsPerStep;
  const comparison: ComparisonRow[] = [
    ...MODELS.map((m) => ({ id: m.id, label: m.label, kind: "frontier" as const, costUsd: (tokensIn * m.input + tokensOut * m.output) / 1_000_000, seconds: frontierSeconds, tokens: tokensIn + tokensOut })),
    { id: "engine", label: "Action Engine", kind: "engine", costUsd: engineCost, seconds: engineSeconds, tokens: 0 },
  ];

  const ref = comparison.find((c) => c.id === "claude-opus-5-5")!;
  const safeEngine = Math.max(engineCost, 1e-6);
  const value: PublicStats = {
    generatedAt: new Date().toISOString(),
    sites,
    siteCount: sites.length,
    actionCount: sites.reduce((s, x) => s + x.actions.length, 0),
    categories: [...new Set(sites.map((s) => s.category))].sort(),
    executions: { measured: timed.length, avgCostUsd: engineCost, avgSeconds: engineSeconds, source: measured ? "measured" : "default" },
    frontier: {
      ...FRONTIER,
      note: "Estimate for a frontier model completing the same task itself with a browsing agent, priced at published per-token list prices.",
    },
    comparison,
    savings: {
      vsModel: ref.label,
      timesCheaper: ref.costUsd / safeEngine,
      percentLess: (1 - engineCost / ref.costUsd) * 100,
      timesFaster: frontierSeconds / Math.max(engineSeconds, 0.01),
      savedPer1000TasksUsd: (ref.costUsd - engineCost) * 1000,
    },
  };
  cache = { at: Date.now(), value };
  return value;
}
