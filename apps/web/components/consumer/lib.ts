"use client";

import type { ActionDTO, ExecutionResultDTO, SchemaLite } from "@iae/shared-types";

/** Consumer API client: everything goes through /api/consumer (restricted key, server-side). */
async function call<T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T> {
  const res = await fetch(`/api/consumer${path}`, {
    method,
    headers: body === undefined ? {} : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
  if (!res.ok) throw new Error(data?.error?.message ?? "Something went wrong. Please try again.");
  return data as T;
}

let allCache: { at: number; data: { items: ActionDTO[] } } | null = null;

export const consumerApi = {
  /** Every active action (the API returns at most 200 per page). Cached briefly: categories and the directory share it. */
  all: async (): Promise<{ items: ActionDTO[] }> => {
    if (allCache && Date.now() - allCache.at < 60_000) return allCache.data;
    const items: ActionDTO[] = [];
    for (let offset = 0; offset < 10_000; offset += 200) {
      const page = await call<{ items: ActionDTO[] }>("GET", `/v1/actions?status=active&limit=200&offset=${offset}`);
      items.push(...page.items);
      if (page.items.length < 200) break;
    }
    allCache = { at: Date.now(), data: { items } };
    return allCache.data;
  },
  search: (query: string) => call<{ items: ActionDTO[] }>("POST", "/v1/actions/search", { query }),
  get: (key: string) => call<ActionDTO>("GET", `/v1/actions/${encodeURIComponent(key)}`),
  run: (action: string, inputs: Record<string, unknown>) => call<ExecutionResultDTO>("POST", "/v1/executions", { action, inputs }),
};

const CATEGORY_NAMES: Record<string, string> = {
  commerce: "Shopping",
  shopping: "Shopping",
  travel: "Travel",
  calendar: "Calendar",
  documents: "Documents",
  subscriptions: "Subscriptions",
  data: "Facts & data",
  places: "Places & maps",
  media: "Media",
  entertainment: "Fun & entertainment",
  finance: "Money & markets",
  text: "Words & language",
  developer: "Developer tools",
  search: "Search",
  social: "Social",
  messaging: "Messaging",
  ai: "AI",
  tools: "Handy tools",
  productivity: "Productivity",
  business: "Business",
  devices: "Devices",
  security: "Security",
  telecom: "Phone & telecom",
  web: "Around the web",
};
export const categoryName = (c: string) => CATEGORY_NAMES[c] ?? humanize(c);

/** "demo-commerce" -> "Demo Commerce", "api-weather-gov" -> "Weather" */
export const siteName = (slug: string) =>
  slug
    .split(/[-_]/)
    .filter((w, i, a) => !(a.length > 1 && /^(com|org|net|io|gov|edu|co|info|dev|app|me|uk|de|fr|api|www)$/.test(w)))
    .map(cap)
    .join(" ") || slug;

/** Real sites first; the built-in demo sites only show when nothing real is available. */
export function visibleActions<T extends { serviceSlug: string }>(items: T[]): T[] {
  const real = items.filter((a) => !a.serviceSlug.startsWith("demo-"));
  return real.length ? real : items;
}

const ACRONYMS = new Set(["id", "url", "api", "sku", "iata"]);
function cap(w: string) {
  return ACRONYMS.has(w.toLowerCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1);
}

/** "orderId" / "order_id" -> "Order ID" */
export function humanize(key: string): string {
  const words = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/);
  return words.map((w, i) => (i === 0 ? cap(w) : ACRONYMS.has(w.toLowerCase()) ? w.toUpperCase() : w.toLowerCase())).join(" ");
}

/** Example values that exist in the built-in test services, shown as hints. */
export const EXAMPLES: Record<string, string> = {
  orderId: "ORD-123",
  eventId: "EVT-0001",
  subscriptionId: "SUB-001",
  flightId: "FL-SFOJFK-20261218-1",
  query: "headphones",
  q: "headphones",
  origin: "SFO",
  destination: "JFK",
  city: "Paris",
  date: "2026-12-18",
};

export type Field = { name: string; label: string; schema: SchemaLite; required: boolean };

export function fieldsOf(action: ActionDTO): Field[] {
  const s = action.inputSchema;
  if (s.type !== "object") return [];
  const req = new Set(s.required ?? []);
  return Object.entries(s.properties ?? {})
    .map(([name, schema]) => ({ name, label: humanize(name), schema, required: req.has(name) }))
    .sort((a, b) => Number(b.required) - Number(a.required) || fieldRank(a.name) - fieldRank(b.name));
}

/** Natural order for common fields (stored schemas don't keep the original property order). */
const ORDER = ["title", "name", "query", "q", "origin", "from", "destination", "to", "city", "date", "start", "end", "check_in", "checkin", "check_out", "checkout"];
function fieldRank(name: string): number {
  const i = ORDER.findIndex((o) => name.toLowerCase() === o || name.toLowerCase().startsWith(o));
  return i === -1 ? ORDER.length : i;
}

/** Date-time fields by name, for fields whose schema doesn't say so. */
export const isDateTimeField = (f: Field) =>
  f.schema.type === "string" && (f.schema.format === "date-time" || /^(start|end)$|(_at|At|Time|time)$/.test(f.name));
export const isDateField = (f: Field) => f.schema.type === "string" && (f.schema.format === "date" || /(^date$|Date$|_date$)/.test(f.name));

/** Hide schema descriptions that are auto-generated noise ("orderId (path parameter)", "end field"). */
export function helpfulDescription(f: Field): string | null {
  const d = f.schema.description?.trim();
  if (!d) return null;
  if (/\((path|query|header) parameter\)$|^\w+ field$/i.test(d) || d.toLowerCase() === f.name.toLowerCase()) return null;
  return d;
}

export function coerce(field: Field, raw: string): unknown {
  const t = field.schema.type;
  if (t === "number" || t === "integer") return Number(raw);
  if (t === "boolean") return raw === "true";
  if (t === "array") return raw.split(",").map((x) => x.trim()).filter(Boolean);
  if (isDateTimeField(field) && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw)) return new Date(raw).toISOString();
  return raw;
}

export type Outcome = { tone: "good" | "wait" | "bad"; title: string; detail?: string };

export function outcomeOf(r: ExecutionResultDTO): Outcome {
  switch (r.execution.status) {
    case "VERIFIED_SUCCESS":
      return { tone: "good", title: "Done", detail: "We checked the result with the site." };
    case "APPROVAL_REQUIRED":
      return { tone: "wait", title: "Waiting for approval", detail: "This needs a person to approve it first. We've sent the request." };
    case "QUEUED":
    case "RUNNING":
      return { tone: "wait", title: "Still working on it" };
    case "UNKNOWN":
      return { tone: "wait", title: "We couldn't confirm it worked", detail: "The site responded, but we couldn't verify the result." };
    default:
      return { tone: "bad", title: "That didn't work", detail: friendlyError(r.execution.error) };
  }
}

function friendlyError(e: string | null): string {
  if (!e) return "Please check what you entered and try again.";
  if (/not found|404/i.test(e)) return "We couldn't find that. Please check what you entered.";
  if (/no longer exists|structural/i.test(e)) return "This site changed recently. We're repairing this action; please try again later.";
  if (/permission|denied|forbidden/i.test(e)) return "This action isn't available to you.";
  if (/unexpected status|validation|invalid/i.test(e)) return "The site didn't accept that. Please check what you entered.";
  return e;
}
