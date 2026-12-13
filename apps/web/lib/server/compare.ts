import Anthropic from "@anthropic-ai/sdk";
import { clauses, keywords, type ActionDTO, type ExecutionResultDTO } from "@iae/shared-types";
import { cleanText, clientIp, Limiter, priceUsd, sameOrigin } from "./chat";
import { buildIndex, lookup, type Listed } from "./lookup";
import { recordRun } from "./measured";
import { libraryListing } from "./stats";
import { consumerKey, upstream } from "./upstream";

/**
 * Side-by-side test: the same model answers the same question twice, once with Tesseract's tested actions
 * as its tools and once on its own with web search. Each run is real and measured here on the server:
 * model tokens (every request of the run added up) and wall-clock time.
 *
 * Safety and cost
 *  - Visitors pick from fixed questions; no visitor text reaches the model.
 *  - The Tesseract side may only run read-only actions that its own search returned in the same run.
 *  - Same-origin only, per-IP limits, and its own daily dollar budget. When the budget or a limit is
 *    reached, the last real result for that question is returned, marked with the time it was measured.
 */

export const PROMPTS = [
  { id: "btcfee", text: "What Bitcoin transaction fee is recommended right now for the fastest confirmation, in sat/vB?" },
  { id: "carbon", text: "What is the carbon intensity of Great Britain's electricity grid right now, in grams of CO2 per kWh?" },
  {
    id: "three",
    text: "Give me three live readings: the Bitcoin transaction fee recommended for the fastest confirmation in sat/vB, the carbon intensity of Great Britain's electricity grid in grams of CO2 per kWh, and the number of people in space right now.",
  },
] as const;
export type Side = "tesseract" | "claude";

/**
 * The web-search side costs roughly fifteen times what the Tesseract side does, so it is measured live a
 * few times a day and that real measurement is shown in between, with its time. The Tesseract side runs
 * live on every click. Each side has its own half of the daily budget, so neither can use up the other's.
 */
export const ALONE_REUSE_MS = 8 * 3_600_000;
export const COMPARE_LIMITS = { perIpPerHour: 40, perIpPerDay: 150, globalPerDay: 600, concurrent: 8, steps: 6, searches: 3, timeoutMs: 75_000, answerChars: 500 } as const;
const SEARCH_USD = 0.01;
/** How much of one action result the model is given. */
const RESULT_CHARS = 6_000;

export type Measured = {
  side: Side;
  prompt: string;
  model: string;
  answer: string;
  inputTokens: number;
  outputTokens: number;
  ms: number;
  costUsd: number;
  /** Web searches the model made (the run on its own only). */
  searches?: number;
  /** What the run did, in order: e.g. "Searched actions: tube status", "Ran travel.tfl_london_status.get", "Web search ×2". */
  steps: string[];
  /** False when the Tesseract side could not get a live result for every part of the question. Such a run is never shown as a measurement. */
  complete?: boolean;
  at: string;
};

export type CompareConfig = { enabled: boolean; hasKey: boolean; model: string; dailyBudgetUsd: number; allowedOrigins: string[] };

export function readCompareConfig(env: Record<string, string | undefined> = process.env): CompareConfig {
  const budget = Number(env.COMPARE_DAILY_BUDGET_USD ?? "1");
  return {
    enabled: (env.COMPARE_ENABLED ?? "true").toLowerCase() !== "false",
    hasKey: Boolean(env.ANTHROPIC_API_KEY),
    // Both sides always use the same model. It is a large one, so the daily budget below covers only a few
    // live tests a day; after that the page shows the last real result, marked with when it was measured.
    model: env.COMPARE_MODEL || "claude-fable-5-2",
    dailyBudgetUsd: Number.isFinite(budget) && budget >= 0 ? Math.min(budget, 2) : 0.6,
    allowedOrigins: (env.CHAT_ALLOWED_ORIGINS ?? "")
      .split(",")
      .map((s) => s.trim().replace(/\/$/, ""))
      .filter(Boolean),
  };
}

/** The one model call both runners use; replaced by a fake in tests. */
export type Create = (params: Anthropic.MessageCreateParamsNonStreaming, opts: { signal: AbortSignal }) => Promise<Anthropic.Message>;
/** Tesseract's own API, as the consumer page uses it. */
export type Backend = {
  /** `quick` is the lookup Tesseract does itself before the model starts: any of the words, best first. */
  search(query: string, quick?: boolean): Promise<ActionDTO[]>;
  run(action: string, inputs: Record<string, unknown>): Promise<ExecutionResultDTO>;
};

const ANSWER_RULE = "Answer in at most two short sentences of plain text, with the actual figures or names. No links, lists or markup.";
const TESSERACT_SYSTEM = `You answer questions with live data from Tesseract, a library of tested website actions.
1. The message lists actions Tesseract already found for the question, and may include live results of actions it already ran. If those results answer the question, answer straight away from them without calling a tool.
2. Otherwise call run_action for each listed action that fits, with its key and the inputs its schema asks for, all in the same turn.
3. Only if none fits, call find_actions with the two or three main nouns of the question, in the question's own words, never the specific values, then run the best result.
4. ${ANSWER_RULE}
If nothing suitable is found, say so in one sentence.`;
const CLAUDE_SYSTEM = `You answer questions that need current information. Use web search to get live data. ${ANSWER_RULE}`;

const TOOLS: Anthropic.Tool[] = [
  {
    name: "find_actions",
    description: "Search Tesseract's library of tested, read-only website actions. Returns matching actions with their keys and input fields.",
    input_schema: { type: "object", properties: { query: { type: "string", description: "Two or three main nouns from the question." } }, required: ["query"], additionalProperties: false },
  },
  {
    name: "run_action",
    description: "Run one action returned by find_actions and get its live result.",
    input_schema: {
      type: "object",
      properties: { key: { type: "string", description: "The action key, exactly as find_actions returned it." }, inputs: { type: "object", description: "Input values named as in the action's fields." } },
      required: ["key"],
      additionalProperties: false,
    },
  },
];

export { clauses, keywords };

function tidy(text: string): string {
  const t = cleanText(text)
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, "")
    .replace(/[<>`*_#[\]{}|\\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > COMPARE_LIMITS.answerChars ? `${t.slice(0, COMPARE_LIMITS.answerChars).replace(/\s+\S*$/, "")}…` : t;
}
const textOf = (m: Anthropic.Message) => m.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join(" ");
const tokensIn = (u: Anthropic.Usage) => u.input_tokens + (u.cache_creation_input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0);

/** Claude with Tesseract's two tools. Every model request in the loop counts toward the totals. */
/**
 * Both sides ask the model for its quickest setting, so the time measured is the work each side has
 * to do and not how long the model chooses to think. Older small models do not take the setting.
 */
const quick = (model: string): { output_config?: { effort: "low" } } => (/haiku-4|claude-3/.test(model) ? {} : { output_config: { effort: "low" } });

export async function runTesseract(deps: { create: Create; backend: Backend; model: string }, prompt: string, signal: AbortSignal): Promise<Omit<Measured, "at" | "prompt">> {
  const started = Date.now();
  const allowed = new Set<string>();
  const steps: string[] = [];
  // Actions that returned a verified live result in this run.
  const worked = new Set<string>();
  const ok = (key: string, out: ExecutionResultDTO) => {
    if (out.execution.status === "VERIFIED_SUCCESS") worked.add(key);
    return out;
  };
  const usable = (found: ActionDTO[]) => found.filter((a) => a.sideEffect === "read" && a.status === "active" && !a.serviceSlug.startsWith("demo-")).slice(0, 6);
  const brief = (found: ActionDTO[]) => JSON.stringify(found.map((a) => ({ key: a.key, name: a.name, description: a.description.slice(0, 200), site: a.serviceSlug, inputs: a.inputSchema })));
  // Tesseract looks the question up in its library before the model's first turn, which saves a round trip.
  // That lookup is inside the measured time. If it finds nothing useful the model can still search itself.
  // Before the model starts, Tesseract looks the question up in its library (part by part when it lists
  // several things) and runs the best match that needs no inputs. The model then usually needs one turn:
  // read the result and answer. All of this is inside the measured time, and the model can still search
  // and run actions itself when what was fetched does not fit.
  const parts = clauses(prompt);
  const needsInput = (a: ActionDTO) => ((a.inputSchema as { required?: unknown[] } | null)?.required ?? []).length > 0;
  const fetched = await Promise.all(
    parts.map(async (part) => {
      const found = await deps.backend.search(part, true).then(usable, () => [] as ActionDTO[]);
      const pick = found.slice(0, 3).find((a) => !needsInput(a));
      if (!pick) return { found, pick: null, result: "" };
      try {
        const out = ok(pick.key, await deps.backend.run(pick.key, {}));
        return { found, pick, result: JSON.stringify({ status: out.execution.status, error: out.execution.error, output: out.output }).slice(0, RESULT_CHARS) };
      } catch {
        return { found, pick: null, result: "" };
      }
    }),
  );
  const seen = new Set<string>();
  const first = fetched.flatMap((f) => f.found.slice(0, parts.length > 1 ? 3 : 6)).filter((a) => !seen.has(a.key) && seen.add(a.key));
  for (const a of first) allowed.add(a.key);
  if (first.length) steps.push("Looked up actions");
  const ran = fetched.filter((f) => f.pick && !fetched.slice(0, fetched.indexOf(f)).some((e) => e.pick?.key === f.pick?.key));
  for (const f of ran) steps.push(`Ran ${f.pick!.key}`);
  const context = [
    prompt,
    ...(first.length ? [`Actions found for this question:\n${brief(first)}`] : []),
    ...ran.map((f) => `Tesseract already ran ${f.pick!.key}. Its live result:\n${f.result}`),
  ].join("\n\n");
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: context }];
  let inputTokens = 0;
  let outputTokens = 0;
  let answer = "";

  for (let i = 0; i < COMPARE_LIMITS.steps; i++) {
    const res = await deps.create({ model: deps.model, max_tokens: 2_000, ...quick(deps.model), system: TESSERACT_SYSTEM, tools: TOOLS, messages }, { signal });
    inputTokens += tokensIn(res.usage);
    outputTokens += res.usage.output_tokens;
    if (res.stop_reason !== "tool_use") {
      answer = textOf(res);
      break;
    }
    messages.push({ role: "assistant", content: res.content });
    // Several tool calls in one turn run at the same time.
    const calls = res.content.flatMap((block) => (block.type === "tool_use" ? [block] : []));
    const results = await Promise.all(
      calls.map(async (block): Promise<Anthropic.ToolResultBlockParam> => {
        const input = (block.input ?? {}) as { query?: unknown; key?: unknown; inputs?: unknown };
        try {
          if (block.name === "find_actions") {
            const query = cleanText(String(input.query ?? "")).slice(0, 120);
            const found = usable(await deps.backend.search(query));
            for (const a of found) allowed.add(a.key);
            steps.push(`Searched actions: ${query}`);
            return { type: "tool_result", tool_use_id: block.id, content: brief(found) };
          }
          if (block.name === "run_action") {
            const key = String(input.key ?? "");
            if (!allowed.has(key)) throw new Error("Unknown action key. Use a key that find_actions returned.");
            const inputs = input.inputs && typeof input.inputs === "object" && !Array.isArray(input.inputs) ? (input.inputs as Record<string, unknown>) : {};
            const out = ok(key, await deps.backend.run(key, inputs));
            steps.push(`Ran ${key}`);
            return { type: "tool_result", tool_use_id: block.id, content: JSON.stringify({ status: out.execution.status, error: out.execution.error, output: out.output }).slice(0, RESULT_CHARS) };
          }
          throw new Error("Unknown tool.");
        } catch (e) {
          return { type: "tool_result", tool_use_id: block.id, content: (e as Error).message.slice(0, 300), is_error: true };
        }
      }),
    );
    messages.push({ role: "user", content: results });
  }
  if (!answer) throw new Error("no answer");
  // Being fast is worth nothing without the answer: the run only counts when each part of the question got a verified live result.
  return { side: "tesseract", model: deps.model, answer: tidy(answer), inputTokens, outputTokens, ms: Date.now() - started, costUsd: priceUsd(deps.model, inputTokens, outputTokens), steps, complete: worked.size >= parts.length };
}

/** The search tool version each model family takes. */
const searchTool = (model: string, newer = !/haiku/.test(model)): Anthropic.ToolUnion =>
  newer ? { type: "web_search_20260209", name: "web_search", max_uses: COMPARE_LIMITS.searches } : { type: "web_search_20250305", name: "web_search", max_uses: COMPARE_LIMITS.searches };

/** The same model on its own, with the standard web search tool. */
export async function runClaude(deps: { create: Create; model: string }, prompt: string, signal: AbortSignal): Promise<Omit<Measured, "at" | "prompt">> {
  const started = Date.now();
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: prompt }];
  let inputTokens = 0;
  let outputTokens = 0;
  let searches = 0;
  let answer = "";
  let newer = !/haiku/.test(deps.model);
  let swapped = false;

  for (let i = 0; i < 4; i++) {
    let res: Anthropic.Message;
    try {
      res = await deps.create({ model: deps.model, max_tokens: 2_000, ...quick(deps.model), system: CLAUDE_SYSTEM, tools: [searchTool(deps.model, newer)], messages }, { signal });
    } catch (e) {
      // A model that does not take this version of the search tool gets the other one, once.
      if (e instanceof Anthropic.BadRequestError && !swapped && i === 0) {
        swapped = true;
        newer = !newer;
        i -= 1;
        continue;
      }
      throw e;
    }
    inputTokens += tokensIn(res.usage);
    outputTokens += res.usage.output_tokens;
    searches += res.usage.server_tool_use?.web_search_requests ?? 0;
    if (res.stop_reason === "pause_turn") {
      messages.push({ role: "assistant", content: res.content });
      continue;
    }
    answer = textOf(res);
    break;
  }
  if (!answer) throw new Error("no answer");
  return {
    side: "claude",
    model: deps.model,
    answer: tidy(answer),
    inputTokens,
    outputTokens,
    ms: Date.now() - started,
    costUsd: priceUsd(deps.model, inputTokens, outputTokens) + searches * SEARCH_USD,
    searches,
    steps: searches ? [`Web search ×${searches}`] : ["Answered without searching"],
  };
}

/* ---------- defaults used by the route ---------- */

let client: Anthropic | undefined;
export const anthropicCreate: Create = (params, opts) => {
  client ??= new Anthropic({ maxRetries: 1 });
  return client.messages.create(params, opts);
};

async function api<T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T> {
  const res = await upstream(method, path, consumerKey(), body);
  if (!res.ok) throw new Error(`The action service answered ${res.status}.`);
  return (await res.json()) as T;
}
let indexed: { from: Listed[]; index: ReturnType<typeof buildIndex> } | null = null;
/** Quick lookups use the listing the site already holds in memory; null until that listing is there. */
function fromMemory(query: string): ActionDTO[] | null {
  const from = libraryListing();
  if (!from.length || from[0]!.sideEffect === undefined) return null;
  if (indexed?.from !== from) indexed = { from, index: buildIndex(from) };
  return lookup(indexed.index, query, 12).map(
    (a) =>
      ({
        key: a.key,
        name: a.name,
        description: a.description,
        serviceSlug: a.serviceSlug,
        sideEffect: a.sideEffect,
        status: "active",
        inputSchema: a.needsInput ? { required: ["call find_actions with this action's name to get its input fields"] } : { type: "object", required: [], properties: {} },
      }) as unknown as ActionDTO,
  );
}
/** Called when the test page loads, so the first run does not pay for building the index. */
export const warmLookup = (): void => void fromMemory("warm");
export const tesseractBackend: Backend = {
  search: async (query, quick) =>
    (quick ? fromMemory(query) : null) ?? (await api<{ items: ActionDTO[] }>("POST", "/v1/actions/search", { query, status: "active", limit: 12, ...(quick ? { match: "any" } : {}) })).items,
  run: (action, inputs) => api<ExecutionResultDTO>("POST", "/v1/executions", { action, inputs, constraints: { environment: "sandbox", maxAgeSeconds: 0 } }),
};

/* ---------- handler ---------- */

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers } });

export function createCompareHandler(deps: { create: Create; backend: Backend; limiter?: Limiter; config?: () => CompareConfig }) {
  const limiter = deps.limiter ?? new Limiter();
  const aloneSpend = new Limiter();
  const config = deps.config ?? (() => readCompareConfig());
  const last = new Map<string, Measured>();

  /** The model and the fixed questions, so the page can show them before anything runs. */
  function GET(): Response {
    const cfg = config();
    return json(200, { available: cfg.enabled && cfg.hasKey, model: cfg.model, prompts: PROMPTS });
  }

  async function POST(req: Request): Promise<Response> {
    const cfg = config();
    if (!sameOrigin(req, cfg.allowedOrigins)) return json(403, { error: "Forbidden" });
    if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) return json(415, { error: "JSON only" });
    const raw = await req.text();
    if (raw.length > 500) return json(413, { error: "Too large" });
    let body: { prompt?: unknown; side?: unknown };
    try {
      body = JSON.parse(raw) as typeof body;
    } catch {
      return json(400, { error: "Bad request" });
    }
    const prompt = PROMPTS.find((p) => p.id === body.prompt);
    const side = body.side === "tesseract" || body.side === "claude" ? body.side : null;
    if (!prompt || !side) return json(400, { error: "Bad request" });

    const key = `${prompt.id}:${side}`;
    /** When a live run is not possible, the last real measurement is shown instead, with its time. */
    const unavailable = (reason: string, status = 200) => {
      const earlier = last.get(key);
      return earlier ? json(200, { result: earlier, live: false, reason }) : json(status, { unavailable: true, reason });
    };

    if (!cfg.enabled) return unavailable("disabled");
    if (!cfg.hasKey) return unavailable("not_configured");

    // The web-search side: a real measurement from the last few hours is shown again instead of paying for a new one.
    const earlier = last.get(key);
    if (side === "claude" && earlier && earlier.model === cfg.model && Date.now() - Date.parse(earlier.at) < ALONE_REUSE_MS) {
      return json(200, { result: earlier, live: false, reason: "recent" });
    }

    const ip = clientIp(req);
    if (limiter.hit(`h:${ip}`, COMPARE_LIMITS.perIpPerHour, 3_600_000)) return unavailable("rate_limited", 429);
    if (limiter.hit(`d:${ip}`, COMPARE_LIMITS.perIpPerDay, 86_400_000)) return unavailable("rate_limited", 429);

    // A typical run, set aside before it starts and replaced by the real cost after: the web-search side reads far more text.
    const reserved = side === "claude" ? priceUsd(cfg.model, 25_000, 800) + COMPARE_LIMITS.searches * SEARCH_USD : priceUsd(cfg.model, 5_000, 300);
    const spend = side === "claude" ? aloneSpend : limiter;
    if (!spend.reserve(reserved, cfg.dailyBudgetUsd / 2, COMPARE_LIMITS.globalPerDay, COMPARE_LIMITS.concurrent)) return unavailable(spend.inFlight >= COMPARE_LIMITS.concurrent ? "busy" : "budget");

    let actual = 0;
    try {
      const once = () => {
        const signal = AbortSignal.timeout(COMPARE_LIMITS.timeoutMs);
        return side === "tesseract" ? runTesseract({ create: deps.create, backend: deps.backend, model: cfg.model }, prompt.text, signal) : runClaude({ create: deps.create, model: cfg.model }, prompt.text, signal);
      };
      // The Tesseract side is cheap, so a run that did not finish is tried once more before giving up.
      let run = await once().catch((e: unknown) => {
        if (side !== "tesseract") throw e;
        actual += reserved;
        return once();
      });
      actual += run.costUsd;
      // A Tesseract run that could not get its live results is tried once more, and is never shown or recorded as a measurement.
      if (side === "tesseract" && run.complete === false) {
        run = await once();
        actual += run.costUsd;
        if (run.complete === false) return unavailable("actions_down", 502);
      }
      const result: Measured = { ...run, prompt: prompt.id, at: new Date().toISOString() };
      last.set(key, result);
      recordRun(result);
      return json(200, { result, live: true });
    } catch {
      actual += reserved;
      return unavailable("run_failed", 502);
    } finally {
      spend.settle(reserved, actual);
    }
  }

  return { GET, POST };
}
