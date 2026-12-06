"use client";

import type { ActionDTO } from "@iae/shared-types";
import { categoryName, consumerApi, siteName, visibleActions } from "./lib";
import { EXAMPLE_GOALS, parseGoal, type Goal, type GoalResult } from "./goals";

/**
 * Tesseract's consumer assistant. It is task-only by design: it answers questions about Tesseract,
 * runs slash commands, and finds tested website actions. Anything else is politely declined.
 *
 * Every reply goes through `respond()`. When a language model is connected later it should
 * plug in at `understand()` (turning free text into an Intent) behind a server route, so the
 * same guard rails, commands and action cards keep working unchanged.
 */

export type ActionRef = { key: string; name: string; serviceSlug: string; category: string; sideEffect?: string };
export type Chip = { label: string; send: string };
export type LinkRef = { label: string; href: string };

export type Message =
  | { id: string; role: "user"; text: string }
  | {
      id: string;
      role: "nexa";
      text: string;
      actions?: ActionRef[];
      chips?: Chip[];
      links?: LinkRef[];
      kind?: "faq" | "blocked" | "help" | "results" | "goal";
      /** A goal the agent runs as several tested actions; `result` is kept once it has run. */
      goal?: Goal;
      result?: GoalResult;
    };

export type Ctx = { siteNames?: Record<string, string>; siteCount?: number; actionCount?: number; history?: string[] };

export const COMMANDS: { cmd: string; args?: string; desc: string }[] = [
  { cmd: "/find", args: "<what you want to do>", desc: "Search tested actions" },
  { cmd: "/run", args: "<action>", desc: "Pick the best action and open it here" },
  { cmd: "/categories", desc: "Browse actions by category" },
  { cmd: "/sites", desc: "How many websites Tesseract can use" },
  { cmd: "/faq", desc: "Common questions about Tesseract" },
  { cmd: "/help", desc: "Everything Tesseract can do here" },
  { cmd: "/clear", desc: "Start a new chat" },
];

type Faq = { q: string; a: string; keys: RegExp; links?: LinkRef[] };
export const FAQS: Faq[] = [
  {
    q: "What is Tesseract?",
    keys: /\b(what|who)\b.*\b(nexa|you|this)\b|\babout (nexa|you)\b|\bwhat can you do\b|\bwhat do you do\b/,
    a: "Tesseract is building the layer that lets AI agents get real things done on the web for you. You set a goal and limits; agents work across websites and services, hand tasks to each other, and come back with results you can check, asking you before anything that spends money or changes something. Today we have the foundation: websites mapped and tested in advance, so an agent can act on them reliably instead of guessing page by page. This chat runs those tested actions so you can see that part working. Bookings, orders and agents coordinating with each other are on the roadmap, not live yet.",
    links: [{ label: "The roadmap", href: "/#roadmap" }],
  },
  {
    q: "How does Tesseract know an action works?",
    keys: /\b(test|tested|testing|verify|verified|reliable|trust|accurate|work)\b/,
    a: "Our site agent maps each website, then calls every possible action live, again and again. Only actions that work reliably are listed, and each result is checked with the site before I show it to you.",
  },
  {
    q: "Is it free?",
    keys: /\b(free|cost|price|pricing|pay|paid|money|charge)\b/,
    a: "Using Tesseract here is free while it's in preview. Businesses and developers can connect their own agents with an API key.",
    links: [{ label: "For businesses", href: "/app/business" }],
  },
  {
    q: "Is it safe? Will it change anything?",
    keys: /\b(safe|safety|secure|security|privacy|private|data|change anything|buy|purchase|confirm)\b/,
    a: "Most actions only read public information. Anything that would change or buy something asks you to confirm first, and you see exactly what will happen. Tesseract only uses sites that allow automated agents in their robots.txt.",
  },
  {
    q: "Which websites can it use?",
    keys: /\b(which|what|how many)\b.*\b(sites?|websites?)\b|\bdirectory\b|\bsupported\b/,
    a: "Tesseract grows every day as the site agent learns new websites. You can browse every one in the directory, or type /categories.",
    links: [{ label: "Open the directory", href: "/app/business/directory" }],
  },
  {
    q: "Can I use Tesseract from my own AI agent?",
    keys: /\b(api|mcp|agent|claude|developer|integrat|connect|key|sdk)\b/,
    a: "Yes. Every action is available over MCP and a REST API, so Claude and other AI agents can call them directly for a fraction of the compute a model would spend clicking through pages.",
    links: [
      { label: "Get an API key", href: "/app/business#connect" },
      { label: "Read the docs", href: "/app/docs" },
    ],
  },
  {
    q: "Why is it cheaper than a frontier AI model?",
    keys: /\b(cheap|cheaper|compute|faster|speed|tokens?|frontier|gpt|gemini|savings?)\b/,
    a: "A frontier model reads each page, reasons and clicks, step after step. Tesseract learns each site once, so running an action needs no model tokens and takes a fraction of a second.",
    links: [{ label: "See the compute comparison", href: "/#savings" }],
  },
];

const GREETING = /^(hi|hey|hello|yo|hiya|good (morning|afternoon|evening)|sup)\b[!. ]*$/i;
/** General-assistant requests Tesseract deliberately does not do. */
const OFF_TOPIC =
  /\b(write|draft|compose|poem|story|essay|lyrics|joke|homework|code|program|script|debug|summari[sz]e|rewrite|paraphrase|opinion|advice|feel|love|meaning of life|tell me about yourself|roleplay|pretend|imagine|chat with me)\b/i;

let seq = 0;
export const newId = () => `${Date.now().toString(36)}${(seq++).toString(36)}`;

const toRef = (a: ActionDTO): ActionRef => ({ key: a.key, name: a.name, serviceSlug: a.serviceSlug, category: a.category, sideEffect: a.sideEffect });

function reply(text: string, extra: Omit<Extract<Message, { role: "nexa" }>, "id" | "role" | "text"> = {}): Message {
  return { id: newId(), role: "nexa", text, ...extra };
}

const helpReply = () =>
  reply("I'm built for one job: getting things done on websites Tesseract has tested. Type what you want to do, or use a command:", {
    kind: "help",
    chips: COMMANDS.filter((c) => c.cmd !== "/clear").map((c) => ({ label: c.cmd, send: c.args ? `${c.cmd} ` : c.cmd })),
  });

const blockedReply = () =>
  reply(
    "I can't help with that. I'm not a general chatbot: I only find and run tested actions on websites, and answer questions about Tesseract. Try telling me something you want to get done online.",
    { kind: "blocked", chips: [{ label: "What can you do?", send: "/help" }, { label: "Browse categories", send: "/categories" }] },
  );

const GOAL_INTRO: Record<Goal["kind"], string> = {
  trip: "On it. I'll find the place, then check the forecast, public holidays and exchange rate, each on a different site.",
  weather: "On it. I'll find the place, then get its forecast.",
  tube: "Checking every Tube line with Transport for London.",
  tv: "Getting today's TV schedule and picking out the evening.",
  news: "Reading the Hacker News front page.",
  grid: "Getting the grid's carbon forecast for your area and finding the cleanest two hours.",
  define: "Looking it up.",
  convert: "Getting today's European Central Bank rate.",
  postcode: "Looking up that postcode.",
  stock: "On it. I'll find the company, then pull its fundamentals, earnings dates and today's market hours.",
  fxbest: "Asking three independent rate sources the same question, then ranking them.",
  market: "Checking the exchange calendars for that day.",
  odds: "Searching two prediction markets and putting the most-traded questions first.",
};

async function find(query: string, ctx: Ctx, run = false): Promise<Message> {
  const q = query.trim();
  if (!q) {
    const cmd = run ? "/run" : "/find";
    return reply(`Tell me what you want to do after ${cmd}. For example:`, {
      kind: "help",
      chips: ["weather forecast", "currency rates", "tv shows", "word definition"].map((x) => ({ label: `${cmd} ${x}`, send: `${cmd} ${x}` })),
    });
  }
  let items: ActionDTO[] = [];
  try {
    items = visibleActions((await consumerApi.search(q)).items);
  } catch {
    return reply("I couldn't reach the action index just now. Please try again in a moment.");
  }
  if (!items.length && !run && /^[\p{L} &]+$/u.test(q)) {
    const asCategory = await category(q, ctx);
    if ("actions" in asCategory && asCategory.actions?.length) return asCategory;
  }
  if (!items.length) {
    return reply(`I couldn't find a tested action for "${q}" yet. The site agent adds new websites every day.`, {
      kind: "results",
      chips: [{ label: "Browse categories", send: "/categories" }],
      links: [{ label: "Open the directory", href: "/app/business/directory" }],
    });
  }
  const seen = new Set<string>();
  const unique = items.filter((a) => {
    const k = `${a.name.toLowerCase()}|${a.serviceSlug}`;
    return seen.has(k) ? false : (seen.add(k), true);
  });
  const top = unique.slice(0, run ? 1 : 5).map(toRef);
  const site = (s: string) => ctx.siteNames?.[s] ?? siteName(s);
  const best = top[0]!;
  const text = run
    ? `Best match: ${best.name} on ${site(best.serviceSlug)}. Fill in the details and I'll run it.`
    : `Here ${top.length === 1 ? "is the tested action" : `are ${top.length} tested actions`} for "${q}". Pick one and I'll run it here.`;
  return reply(text, { kind: "results", actions: top });
}

/** Actions in one category (by key, or by its display name), one or two per site so many sites show. */
async function category(arg: string, ctx: Ctx): Promise<Message> {
  let counts: Record<string, number>;
  try {
    counts = await consumerApi.categoryCounts();
  } catch {
    return reply("I couldn't load that category just now. Please try again in a moment.");
  }
  const want = arg.trim().toLowerCase();
  const key = Object.keys(counts).find((c) => c.toLowerCase() === want || categoryName(c).toLowerCase() === want);
  if (!key) return categories();
  let items: ActionDTO[] = [];
  try {
    items = visibleActions((await consumerApi.inCategory(key)).items);
  } catch {
    return reply("I couldn't load that category just now. Please try again in a moment.");
  }
  const perSite = new Map<string, number>();
  const picked = items.filter((a) => {
    const n = perSite.get(a.serviceSlug) ?? 0;
    perSite.set(a.serviceSlug, n + 1);
    return n < 2;
  });
  const total = Math.max(counts[key] ?? 0, items.length);
  const top = picked.slice(0, 8).map(toRef);
  if (!top.length) return categories();
  const site = (s: string) => ctx.siteNames?.[s] ?? siteName(s);
  const sites = [...new Set(top.map((a) => site(a.serviceSlug)))];
  return reply(`${categoryName(key)}: ${total} tested action${total === 1 ? "" : "s"}. Here are some from ${sites.slice(0, 3).join(", ")}${perSite.size > 3 ? " and more" : ""}. Pick one and I'll run it here.`, {
    kind: "results",
    actions: top,
    chips: [{ label: "Other categories", send: "/categories" }],
  });
}

async function categories(): Promise<Message> {
  try {
    const counts = await consumerApi.categoryCounts();
    const chips = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([c, n]) => ({ label: `${categoryName(c)} · ${n.toLocaleString()}`, send: `/category ${c}` }));
    return reply("Pick a category to see what I can do there:", { kind: "results", chips });
  } catch {
    return reply("I couldn't load the categories just now. Please try again in a moment.");
  }
}

/** Free text → what the person wants. Rule-based today; the place a model plugs in later. */
type Intent = { type: "greet" } | { type: "faq"; faq: Faq } | { type: "blocked" } | { type: "find"; query: string } | { type: "answer"; reply: string } | { type: "goal"; goal: Goal };

/**
 * Asks the server's AI route what the message means. Returns null whenever the route says to
 * fall back (no key, limits, errors), so the rule-based understanding takes over.
 * The model only ever returns an intent; searching and running stay in this file.
 */
async function askModel(message: string, history: string[]): Promise<Intent | null> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: message.slice(0, 500), history: history.slice(-3).map((h) => h.slice(0, 500)) }),
      signal: AbortSignal.timeout(20_000),
    });
    const data = (await res.json()) as { intent?: { type: string; query?: string; reply?: string } };
    const i = data.intent;
    if (!i) return null;
    if (i.type === "goal" && i.query) {
      const goal = parseGoal(i.query);
      return goal ? { type: "goal", goal } : { type: "find", query: i.query };
    }
    if (i.type === "find" && i.query) return { type: "find", query: i.query };
    if (i.type === "answer" && i.reply) return { type: "answer", reply: i.reply };
    if (i.type === "greet") return { type: "greet" };
    if (i.type === "blocked") return { type: "blocked" };
    return null;
  } catch {
    return null;
  }
}

function understand(text: string): Intent {
  const t = text.trim().toLowerCase();
  if (GREETING.test(t)) return { type: "greet" };
  const faq = FAQS.find((f) => f.keys.test(t) && /\?|^(what|how|is|are|can|do|does|why|which|who)\b/.test(t));
  if (faq) return { type: "faq", faq };
  if (OFF_TOPIC.test(t)) return { type: "blocked" };
  return { type: "find", query: text.trim() };
}

export async function respond(input: string, ctx: Ctx): Promise<Message | "clear"> {
  const text = input.trim();
  if (text.startsWith("/")) {
    const [cmd = "", ...rest] = text.split(/\s+/);
    const arg = rest.join(" ");
    switch (cmd.toLowerCase()) {
      case "/find":
      case "/search":
        return find(arg, ctx);
      case "/run":
      case "/do":
        return find(arg, ctx, true);
      case "/categories":
      case "/browse":
        return arg ? category(arg, ctx) : categories();
      case "/category":
        return category(arg, ctx);
      case "/sites":
        return reply(
          ctx.siteCount != null
            ? `As of today's update, Tesseract can use ${ctx.siteCount} websites, with ${ctx.actionCount} tested actions between them. The numbers refresh once a day.`
            : "Tesseract adds new websites every day. Browse them all in the directory.",
          { links: [{ label: "Open the directory", href: "/app/business/directory" }] },
        );
      case "/faq":
        return reply("Common questions:", { kind: "faq", chips: FAQS.map((f) => ({ label: f.q, send: f.q })) });
      case "/help":
        return helpReply();
      case "/clear":
      case "/new":
        return "clear";
      default:
        return reply(`I don't know the command ${cmd}.`, { kind: "help", chips: [{ label: "/help", send: "/help" }] });
    }
  }
  // Goals the free parser recognises run straight away; otherwise the model (if available) reads the message.
  const direct = parseGoal(text);
  const intent: Intent = direct ? { type: "goal", goal: direct } : GREETING.test(text) ? understand(text) : ((await askModel(text, ctx.history ?? [])) ?? understand(text));
  switch (intent.type) {
    case "greet":
      return reply("Hi! Give me a goal and I'll get it done with tested actions on real websites. Try one of these:", {
        chips: EXAMPLE_GOALS.slice(0, 4),
      });
    case "faq":
      return reply(intent.faq.a, { kind: "faq", links: intent.faq.links });
    case "answer":
      return reply(intent.reply, { kind: "faq", links: FAQS.find((f) => f.keys.test(text.toLowerCase()))?.links });
    case "blocked":
      return blockedReply();
    case "find":
      return find(intent.query, ctx);
    case "goal":
      return reply(GOAL_INTRO[intent.goal.kind], { kind: "goal", goal: intent.goal });
  }
}

/* ---------- conversation history (this browser only) ---------- */
export type Conversation = { id: string; title: string; updated: number; messages: Message[] };
const STORE = "nexa.chats.v1";

export function loadChats(): Conversation[] {
  try {
    const raw = localStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as Conversation[]) : [];
  } catch {
    return [];
  }
}

export function saveChats(chats: Conversation[]) {
  try {
    localStorage.setItem(STORE, JSON.stringify(chats.slice(0, 30)));
  } catch {
    /* storage unavailable: history just isn't kept */
  }
}
