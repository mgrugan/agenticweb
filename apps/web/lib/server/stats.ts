import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import type { ActionDTO, ExecutionDTO } from "@iae/shared-types";
import { measuredPair } from "./measured";
import { consumerKey, upstream } from "./upstream";

/**
 * Public, aggregated numbers for the landing pages: which websites are usable right now
 * and what a question costs with Tesseract versus a model answering it on its own.
 * The comparison is built from the live test's measured pair; models that were not
 * run are estimated from it, and the pair is returned so the page can show the working.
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
  provider: string;
  /** USD per million tokens, for frontier rows. */
  price?: { input: number; output: number; source: string };
  kind: "frontier" | "engine";
  /** True for the model the live test actually ran; the other models are worked out from that run. */
  measured?: boolean;
  costUsd: number;
  seconds: number;
  tokens: number;
}

export interface PublicStats {
  generatedAt: string;
  sites: SiteSummary[];
  /** Display name for every service slug with published actions. */
  siteNames: Record<string, string>;
  siteCount: number;
  actionCount: number;
  categories: string[];
  executions: { measured: number; avgCostUsd: number; avgSeconds: number; source: "measured" | "default" };
  /** The live-test pair every figure in the comparison is built from. */
  baseline: {
    model: string;
    modelLabel: string;
    measuredAt: string;
    /** False when this server has not run the test yet and a recorded live pair is shown. */
    live: boolean;
    searchUsd: number;
    alone: { inputTokens: number; outputTokens: number; searches: number; seconds: number };
    tesseract: { inputTokens: number; outputTokens: number; seconds: number };
    note: string;
  };
  comparison: ComparisonRow[];
  pricesAsOf: string;
  savings: {
    /** Against the average frontier model in the comparison. */
    timesCheaper: number;
    percentLess: number;
    timesFaster: number;
    savedPer1000TasksUsd: number;
    avgFrontierCostUsd: number;
    cheapest: { label: string; timesCheaper: number };
    priciest: { label: string; timesCheaper: number };
  };
}

/**
 * Flagship models from each major provider. USD per million tokens (input, output) at standard
 * list prices for prompts under each provider's long-context threshold. Prices change often:
 * update this list and PRICES_AS_OF together.
 */
const PRICES_AS_OF = "December 2026";
const MODELS = [
  { id: "openai-gpt-6-3-astra", label: "GPT-6.3 Astra", provider: "OpenAI", input: 8, output: 40, source: "https://benchlm.ai/openai/api-pricing" },
  { id: "openai-gpt-6-2-astra", label: "GPT-6.2 Astra", provider: "OpenAI", input: 8, output: 40, source: "https://benchlm.ai/openai/api-pricing" },
  { id: "claude-fable-5-2", label: "Fable 5.2", provider: "Anthropic", input: 8, output: 40, source: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { id: "gemini-4-carbon", label: "Gemini 4 Carbon", provider: "Google", input: 4, output: 20, source: "https://benchlm.ai/google/api-pricing" },
  { id: "claude-opus-5-5", label: "Opus 5.5", provider: "Anthropic", input: 4, output: 20, source: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { id: "claude-sonnet-5-5", label: "Sonnet 5.5", provider: "Anthropic", input: 2, output: 10, source: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { id: "grok-4-7", label: "Grok 4.7", provider: "xAI", input: 2, output: 6, source: "https://benchlm.ai/xai/api-pricing" },
  { id: "mistral-large-4", label: "Mistral Large 4", provider: "Mistral", input: 1.36, output: 4.18, source: "https://pricepertoken.com/pricing-page/model/mistral-ai-mistral-large-4" },
  { id: "deepseek-v4-pro", label: "DeepSeek V4 Pro", provider: "DeepSeek", input: 1.32, output: 3.96, source: "https://www.infoworld.com/article/4209439/deepseek-raises-some-v4-prices-by-more-than-10x-as-ai-demand-strains-capacity.html" },
] as const;

/** What one web search costs on top of tokens. Providers charge about this; it is an estimate for the others. */
const SEARCH_USD = 0.01;

/** Used only until the engine has run enough real tasks to measure. */
const DEFAULT_ENGINE = { costUsd: 0.0002, seconds: 0.25 };

let cache: { at: number; value: PublicStats } | null = null;
let building: Promise<PublicStats> | null = null;
/** The library grows during the day (new sites are re-tested and published continuously), so refresh every ten minutes. */
const REFRESH_MS = 10 * 60_000;
const RETRY_MS = 3 * 60_000;

function skillIndex(wanted: Set<string>): Map<string, { name: string; homepage: string | null }> {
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
      // Institution websites that share one interface are stored one line each, in one or more files per kind.
      // Only the sites asked for are kept: the library is far larger than what one page lists.
      const packedDir = join(dir, "skills", "_packed");
      for (const file of existsSync(packedDir) ? readdirSync(packedDir).filter((f) => f.endsWith(".jsonl")) : []) {
        for (const line of readFileSync(join(packedDir, file), "utf8").split("\n")) {
          if (!line) continue;
          const slug = /^\{"s":"([^"\\]+)"/.exec(line)?.[1];
          if (slug && !wanted.has(slug)) continue;
          try {
            const e = JSON.parse(line) as { s: string; n: string; o: string };
            if (wanted.has(e.s)) out.set(e.s, { name: e.n, homepage: e.o });
          } catch {
            /* skip an unreadable line */
          }
        }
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

type ListedAction = Pick<ActionDTO, "key" | "name" | "description" | "category" | "serviceSlug"> & { sideEffect?: string; needsInput?: boolean };

let listing: ListedAction[] = [];
/**
 * The library listing from the last snapshot, for finding actions without a database query. Empty until
 * the first snapshot has been built; asking for it also keeps the snapshot fresh in the background.
 */
export function libraryListing(): ListedAction[] {
  void publicStats().catch(() => undefined);
  return listing;
}

/** Ask again a few times: the API answers these from memory once it has worked them out. */
async function patient<T>(path: string, tries = 3): Promise<T> {
  for (let i = 1; ; i++) {
    try {
      return await json<T>(path);
    } catch (e) {
      if (i >= tries) throw e;
      await new Promise((r) => setTimeout(r, 20_000));
    }
  }
}

/** The actions listed on the site (at most 30,000), and whether that is all of them. */
async function allActiveActions(): Promise<{ items: ListedAction[]; complete: boolean }> {
  const { items } = await patient<{ items: ListedAction[] }>("/v1/registry/sites");
  return { items, complete: items.length < 30_000 };
}

const titleCase = (slug: string) =>
  slug
    .split("-")
    .filter((w, i, a) => !(a.length > 1 && /^(com|org|net|io|gov|edu|co|info|dev|app|me|uk|api|www)$/.test(w)))
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ") || slug;

export async function publicStats(): Promise<PublicStats> {
  if (cache && Date.now() - cache.at < REFRESH_MS) return cache.value;
  // One rebuild at a time; visitors keep getting the previous snapshot while it runs. A rebuild that fails
  // (the API could not give the totals) publishes nothing: the previous snapshot stays, and the next try is
  // a few minutes later, so a short or partial count is never shown.
  building ??= buildStats()
    .catch((e: unknown) => {
      if (cache) cache.at = Date.now() - REFRESH_MS + RETRY_MS;
      throw e;
    })
    .finally(() => (building = null));
  if (cache) {
    building.catch(() => undefined);
    return cache.value;
  }
  return building;
}

async function buildStats(): Promise<PublicStats> {

  const [{ items: actions, complete }, executions] = await Promise.all([
    allActiveActions(),
    json<{ items: ExecutionDTO[] }>("/v1/executions?status=VERIFIED_SUCCESS&limit=200").then((r) => r.items, () => [] as ExecutionDTO[]),
  ]);

  listing = actions;
  // Real websites only; the built-in demo sites are shown only when nothing real exists yet.
  const real = actions.filter((a) => !a.serviceSlug.startsWith("demo-"));
  const shown = real.length ? real : actions;
  const index = skillIndex(new Set(actions.map((a) => a.serviceSlug)));
  const bySite = new Map<string, SiteSummary>();
  for (const a of shown) {
    const meta = index.get(a.serviceSlug);
    const name = meta?.name ?? titleCase(a.serviceSlug);
    // One entry per website: a site that publishes its API description twice (e.g. JSON and YAML) is merged.
    const id = name.toLowerCase();
    const site = bySite.get(id) ?? { slug: a.serviceSlug, name, category: a.category, homepage: meta?.homepage ?? null, actions: [] };
    // Descriptions are clipped: this snapshot is sent to every visitor, and the library has thousands of actions.
    if (!site.actions.some((x) => x.name === a.name)) site.actions.push({ key: a.key, name: a.name, description: a.description.length > 140 ? `${a.description.slice(0, 139).trimEnd()}…` : a.description });
    bySite.set(id, site);
  }
  const sites = [...bySite.values()].sort((x, y) => x.name.localeCompare(y.name));
  const siteNames: Record<string, string> = {};
  for (const a of actions) siteNames[a.serviceSlug] ??= index.get(a.serviceSlug)?.name ?? titleCase(a.serviceSlug);

  const timed = executions.filter((e) => e.durationMs !== null && e.costUsd >= 0) as Array<ExecutionDTO & { durationMs: number }>;
  const measured = timed.length >= 3;
  const engineCost = measured ? timed.reduce((s, e) => s + e.costUsd, 0) / timed.length : DEFAULT_ENGINE.costUsd;
  const engineSeconds = measured ? timed.reduce((s, e) => s + e.durationMs, 0) / timed.length / 1000 : DEFAULT_ENGINE.seconds;

  // Everything below comes from the live test: the same question answered by the same model on its own (with
  // web search) and with Tesseract. That model's row is measured. The other models are worked out from it:
  // the same token counts and searches at their own list prices, and the same time.
  const { pair, live } = measuredPair();
  const alone = pair.alone;
  const withT = pair.tesseract;
  const price = (m: { input: number; output: number }, t: { inputTokens: number; outputTokens: number }) => (t.inputTokens * m.input + t.outputTokens * m.output) / 1_000_000;
  const aloneSeconds = alone.ms / 1000;
  const withSeconds = withT.ms / 1000;
  const frontier: ComparisonRow[] = MODELS.map((m) => ({
    id: m.id,
    label: m.label,
    provider: m.provider,
    price: { input: m.input, output: m.output, source: m.source },
    kind: "frontier" as const,
    measured: m.id === pair.model,
    costUsd: price(m, alone) + alone.searches * SEARCH_USD,
    seconds: aloneSeconds,
    tokens: alone.inputTokens + alone.outputTokens,
  })).sort((a, b) => b.costUsd - a.costUsd);
  // With Tesseract the model still reads the result and writes the answer, so its tokens are priced too.
  // One row: the average across the same models, plus what running the action costs.
  const withCost = MODELS.reduce((n, m) => n + price(m, withT), 0) / MODELS.length + engineCost;
  const comparison: ComparisonRow[] = [...frontier, { id: "engine", label: "Tesseract", provider: "Us", kind: "engine", measured: true, costUsd: withCost, seconds: withSeconds, tokens: withT.inputTokens + withT.outputTokens }];

  const avgFrontier = frontier.reduce((n, c) => n + c.costUsd, 0) / frontier.length;
  const cheapest = frontier[frontier.length - 1]!;
  const priciest = frontier[0]!;
  const withFor = (id: string) => price(MODELS.find((m) => m.id === id)!, withT) + engineCost;
  const safeEngine = Math.max(withCost, 1e-6);
  // When the library is larger than what is listed here, the headline numbers come from a count of everything.
  const listed = { sites: sites.length, actions: sites.reduce((s, x) => s + x.actions.length, 0) };
  const counts = complete ? listed : await patient<{ sites: number; actions: number }>("/v1/registry/counts");
  const value: PublicStats = {
    generatedAt: new Date().toISOString(),
    sites,
    siteNames,
    siteCount: Math.max(listed.sites, counts.sites),
    actionCount: Math.max(listed.actions, counts.actions),
    categories: [...new Set(sites.map((s) => s.category))].sort(),
    executions: { measured: timed.length, avgCostUsd: engineCost, avgSeconds: engineSeconds, source: measured ? "measured" : "default" },
    baseline: {
      model: pair.model,
      modelLabel: MODELS.find((m) => m.id === pair.model)?.label ?? pair.model,
      measuredAt: pair.at,
      live,
      searchUsd: SEARCH_USD,
      alone: { inputTokens: alone.inputTokens, outputTokens: alone.outputTokens, searches: alone.searches, seconds: aloneSeconds },
      tesseract: { inputTokens: withT.inputTokens, outputTokens: withT.outputTokens, seconds: withSeconds },
      note: "Measured by the live test on this site: one question needing a live figure, answered by the same model on its own with web search and with Tesseract. Other models are worked out from that run at their list prices.",
    },
    comparison,
    pricesAsOf: PRICES_AS_OF,
    savings: {
      timesCheaper: avgFrontier / safeEngine,
      percentLess: (1 - withCost / avgFrontier) * 100,
      timesFaster: aloneSeconds / Math.max(withSeconds, 0.01),
      savedPer1000TasksUsd: (avgFrontier - withCost) * 1000,
      avgFrontierCostUsd: avgFrontier,
      // Like for like: each model on its own against the same model with Tesseract.
      cheapest: { label: cheapest.label, timesCheaper: cheapest.costUsd / Math.max(withFor(cheapest.id), 1e-6) },
      priciest: { label: priciest.label, timesCheaper: priciest.costUsd / Math.max(withFor(priciest.id), 1e-6) },
    },
  };
  cache = { at: Date.now(), value };
  return value;
}
