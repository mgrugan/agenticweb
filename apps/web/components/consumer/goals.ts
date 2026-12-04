"use client";

import type { ExecutionResultDTO } from "@iae/shared-types";
import { consumerApi } from "./lib";

/**
 * Goals: one sentence in, an outcome out. The agent turns the sentence into a plan of tested actions
 * on different websites, runs them in order (feeding what one step learns into the next), and writes a
 * short brief from the verified results. Every step is an ordinary tested action, exactly what an
 * agent connected over MCP or REST would call, so the trace shown under each brief is the real thing.
 */

export type GoalKind = "trip" | "weather" | "tube" | "tv" | "news" | "grid" | "define" | "convert" | "postcode";
export type Goal = {
  kind: GoalKind;
  place?: string;
  word?: string;
  postcode?: string;
  country?: string;
  amount?: number;
  from?: string;
  to?: string;
  query?: string;
};

export type Step = {
  label: string;
  site: string;
  action: string;
  inputs: Record<string, unknown>;
  status: "pending" | "running" | "done" | "failed" | "skipped";
  ms?: number;
  executionId?: string;
  note?: string;
};
export type BriefLine = { label: string; text: string; href?: string };
export type GoalResult = { title: string; steps: Step[]; brief: BriefLine[]; ok: boolean; finishedAt: string };

/* ---------- the tested actions goals are built from ---------- */
export const A = {
  place: "places.open_meteo_places_place.get",
  weather: "travel.met_norway_weather_forecast.get",
  rates: "finance.frankfurter_currency_rates.get",
  holidays: "travel.openholidays_holidays.list",
  tube: "travel.tfl_london_status.get",
  news: "media.hacker_news_stories.search",
  tv: "entertainment.tvmaze_schedule.get",
  define: "text.free_dictionary_definition.get",
  postcode: "places.zippopotam_postcode.get",
  grid: "data.carbon_intensity_forecast.get",
} as const;

const SITE: Record<string, string> = {
  [A.place]: "Open-Meteo Places",
  [A.weather]: "MET Norway",
  [A.rates]: "Frankfurter (ECB rates)",
  [A.holidays]: "OpenHolidays",
  [A.tube]: "Transport for London",
  [A.news]: "Hacker News",
  [A.tv]: "TVmaze",
  [A.define]: "Free Dictionary",
  [A.postcode]: "Zippopotam",
  [A.grid]: "Carbon Intensity (NESO)",
};

/** Example goals shown to people: each one is a real multi-step run. */
export const EXAMPLE_GOALS: { label: string; send: string }[] = [
  { label: "Plan a weekend in Lisbon", send: "Plan a weekend in Lisbon" },
  { label: "Is the Tube running?", send: "Is the London Tube running right now?" },
  { label: "When should I run my dishwasher? (SW1A)", send: "When is the best time to run my dishwasher in SW1A?" },
  { label: "What's big in tech today?", send: "What's big in tech today?" },
  { label: "What's on TV tonight?", send: "What's on TV tonight?" },
  { label: "Convert 250 USD to JPY", send: "Convert 250 USD to JPY" },
];

/* ---------- understanding a sentence (free, no model) ---------- */
const clean = (s: string) => s.replace(/[?.!]+$/, "").replace(/\b(please|right now|today|tonight|this weekend|next weekend|next week)\b/gi, "").replace(/\s+/g, " ").trim();
const UK_OUTWARD = /\b([A-Z]{1,2}\d[A-Z\d]?)(?:\s*\d[A-Z]{2})?\b/i;

export function parseGoal(input: string): Goal | null {
  const t = input.trim();
  const l = t.toLowerCase();
  let m: RegExpMatchArray | null;
  if ((m = t.match(/(\d+(?:[.,]\d+)?)\s*([A-Za-z]{3})\s+(?:to|in|into)\s+([A-Za-z]{3})\b/)))
    return { kind: "convert", amount: Number(m[1]!.replace(",", ".")), from: m[2]!.toUpperCase(), to: m[3]!.toUpperCase() };
  if (/\b(tube|underground|tfl|elizabeth line|overground)\b/.test(l)) return { kind: "tube" };
  if (/\b(dishwasher|washing machine|tumble dryer|charge my (car|ev)|electricity|carbon|grid|greenest|cleanest)\b/.test(l)) {
    const pc = t.match(UK_OUTWARD);
    return { kind: "grid", postcode: pc ? pc[1]!.toUpperCase() : "SW1A" };
  }
  if (/\b(tech|hacker news|startup|programming)\b.*\b(news|today|happening|big|trending|reading)\b|\bwhat'?s (big|happening|new) in tech\b/.test(l)) return { kind: "news" };
  if (/\b(on (tv|telly)|tv (tonight|today|schedule|listings)|watch tonight)\b/.test(l)) {
    const c = l.match(/\b(in|for) (the )?(us|usa|america|uk|britain|canada|australia|ireland|germany|france)\b/);
    const map: Record<string, string> = { us: "US", usa: "US", america: "US", uk: "GB", britain: "GB", canada: "CA", australia: "AU", ireland: "IE", germany: "DE", france: "FR" };
    return { kind: "tv", country: c ? map[c[3]!] : regionOf() };
  }
  if ((m = l.match(/^(?:define|definition of|meaning of|what does)\s+["']?([a-z-]{2,30})["']?(?:\s+mean)?\b/))) return { kind: "define", word: m[1]! };
  if ((m = t.match(/\b(?:trip|travel(?:l?ing)?|visit(?:ing)?|weekend|holiday|vacation|heading|fly(?:ing)?)\b.*?\b(?:to|in|at|around)\s+([A-Z][\p{L}'’ -]{1,40}|[\p{L}'’ -]{2,40})$/iu)))
    return { kind: "trip", place: clean(m[1]!) };
  if ((m = t.match(/\b(?:weather|forecast|rain|umbrella|temperature|sunny|cold|warm)\b.*?\b(?:in|for|at)\s+([\p{L}'’ -]{2,40})$/iu))) return { kind: "weather", place: clean(m[1]!) };
  if ((m = t.match(/^(?:postcode|zip(?: code)?)\s+([A-Za-z0-9 -]{3,10})$/i))) return { kind: "postcode", postcode: m[1]!.trim(), country: "us" };
  return null;
}

/** The visitor's country from their browser language (en-GB → GB), for TV listings and home currency. */
export function regionOf(): string {
  try {
    const r = new Intl.Locale(navigator.language).maximize().region;
    return r ?? "US";
  } catch {
    return "US";
  }
}

const CURRENCY: Record<string, string> = {
  US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", NZ: "NZD", JP: "JPY", CN: "CNY", HK: "HKD", SG: "SGD", IN: "INR", KR: "KRW", CH: "CHF", NO: "NOK", SE: "SEK", DK: "DKK",
  PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", BG: "BGN", IS: "ISK", TR: "TRY", BR: "BRL", MX: "MXN", ZA: "ZAR", IL: "ILS", TH: "THB", MY: "MYR", ID: "IDR", PH: "PHP",
  DE: "EUR", FR: "EUR", ES: "EUR", PT: "EUR", IT: "EUR", NL: "EUR", BE: "EUR", AT: "EUR", IE: "EUR", FI: "EUR", GR: "EUR", LU: "EUR", SK: "EUR", SI: "EUR", EE: "EUR",
  LV: "EUR", LT: "EUR", MT: "EUR", CY: "EUR", HR: "EUR", MC: "EUR", AD: "EUR", SM: "EUR", VA: "EUR", ME: "EUR",
};

/* ---------- running ---------- */
type Runner = { steps: Step[]; emit: () => void };

async function step<T>(r: Runner, label: string, action: string, inputs: Record<string, unknown>): Promise<T | null> {
  const s: Step = { label, site: SITE[action] ?? action, action, inputs, status: "running" };
  r.steps.push(s);
  r.emit();
  const t0 = performance.now();
  try {
    const res: ExecutionResultDTO = await consumerApi.run(action, inputs);
    s.ms = Math.round(performance.now() - t0);
    s.executionId = res.execution.id;
    if (res.execution.status !== "VERIFIED_SUCCESS") throw new Error(res.execution.error ?? "the site didn't confirm the result");
    s.status = "done";
    r.emit();
    return res.output as T;
  } catch (e) {
    s.status = "failed";
    s.note = (e as Error).message.slice(0, 160);
    r.emit();
    return null;
  }
}

function skip(r: Runner, label: string, action: string, note: string) {
  r.steps.push({ label, site: SITE[action] ?? action, action, inputs: {}, status: "skipped", note });
  r.emit();
}

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

export function titleFor(g: Goal): string {
  switch (g.kind) {
    case "trip": return `Weekend brief: ${g.place}`;
    case "weather": return `Weather: ${g.place}`;
    case "tube": return "London Tube right now";
    case "tv": return "What's on TV tonight";
    case "news": return "What's big in tech today";
    case "grid": return `Cleanest time to use power near ${g.postcode}`;
    case "define": return `Meaning of "${g.word}"`;
    case "convert": return `${g.amount} ${g.from} in ${g.to}`;
    case "postcode": return `Postcode ${g.postcode}`;
  }
}

export async function runGoal(goal: Goal, onChange: (steps: Step[]) => void): Promise<GoalResult> {
  const r: Runner = { steps: [], emit: () => onChange(r.steps.map((s) => ({ ...s }))) };
  const brief: BriefLine[] = [];
  try {
    await RECIPES[goal.kind](goal, r, brief);
  } catch {
    /* a recipe never throws on purpose; anything unexpected just ends the run with what we have */
  }
  return { title: titleFor(goal), steps: r.steps, brief, ok: brief.length > 0, finishedAt: new Date().toISOString() };
}

type Place = { name: string; latitude: number; longitude: number; country_code: string; country?: string; admin1?: string; timezone?: string; population?: number };

async function findPlace(r: Runner, name: string): Promise<Place | null> {
  const out = await step<{ results?: Place[] }>(r, `Find "${name}" on the map`, A.place, { name, count: 1, language: "en" });
  return out?.results?.[0] ?? null;
}

const RECIPES: Record<GoalKind, (g: Goal, r: Runner, b: BriefLine[]) => Promise<void>> = {
  async trip(g, r, b) {
    const place = await findPlace(r, g.place ?? "");
    if (!place) return void (r.steps.at(-1)?.status === "done" && b.push({ label: "Place", text: `I couldn't find "${g.place}" on the map.` }));
    const where = [place.name, place.country].filter(Boolean).join(", ");
    b.push({ label: "Where", text: `${where}${place.timezone ? ` · local time ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: place.timezone })}` : ""}` });

    const wx = await step<MetForecast>(r, "Get the 3-day forecast", A.weather, { lat: round(place.latitude), lon: round(place.longitude) });
    if (wx) b.push({ label: "Weather", text: weatherBrief(wx, place.timezone, 3) });

    const today = new Date();
    const hol = await step<Holiday[]>(r, "Check public holidays in the next two weeks", A.holidays, {
      countryIsoCode: place.country_code,
      validFrom: iso(today),
      validTo: iso(addDays(today, 14)),
      languageIsoCode: "EN",
    });
    if (hol) {
      const national = hol.filter((h) => h.nationwide !== false);
      b.push({
        label: "Holidays",
        text: national.length
          ? national.slice(0, 3).map((h) => `${fmtDay(h.startDate)}: ${h.name?.[0]?.text ?? "public holiday"}`).join(" · ") + ". Shops and transport may run differently."
          : "No public holidays in the next two weeks.",
      });
    } else r.steps[r.steps.length - 1]!.note = `No holiday data for ${place.country ?? place.country_code} (OpenHolidays covers Europe and a few others).`;

    const home = CURRENCY[regionOf()] ?? "USD";
    const local = CURRENCY[place.country_code];
    if (local && local !== home) {
      const fx = await step<{ rates?: Record<string, number> }>(r, `Convert ${home} to ${local}`, A.rates, { from: home, to: local });
      const rate = fx?.rates?.[local];
      if (rate) b.push({ label: "Money", text: `1 ${home} = ${fmtNum(rate)} ${local} (European Central Bank rate). 100 ${home} ≈ ${fmtNum(rate * 100)} ${local}.` });
    } else if (local) skip(r, "Currency", A.rates, `They use ${local}, the same as you.`);
  },

  async weather(g, r, b) {
    const place = await findPlace(r, g.place ?? "");
    if (!place) return void (r.steps.at(-1)?.status === "done" && b.push({ label: "Place", text: `I couldn't find "${g.place}" on the map.` }));
    const wx = await step<MetForecast>(r, "Get the forecast", A.weather, { lat: round(place.latitude), lon: round(place.longitude) });
    b.push({ label: "Where", text: [place.name, place.admin1, place.country].filter(Boolean).join(", ") });
    if (wx) {
      b.push({ label: "Now", text: nowBrief(wx) });
      b.push({ label: "Next days", text: weatherBrief(wx, place.timezone, 3) });
    }
  },

  async tube(_g, r, b) {
    const lines = await step<TflLine[]>(r, "Check every Tube line", A.tube, { modes: "tube" });
    if (!lines) return;
    const bad = lines.filter((l) => l.lineStatuses?.some((s) => s.statusSeverity !== 10));
    if (!bad.length) b.push({ label: "Status", text: `Good service on all ${lines.length} lines.` });
    else {
      b.push({ label: "Status", text: `${lines.length - bad.length} of ${lines.length} lines have a good service.` });
      for (const l of bad.slice(0, 6)) {
        const s = l.lineStatuses!.find((x) => x.statusSeverity !== 10)!;
        b.push({ label: l.name, text: `${s.statusSeverityDescription}${s.reason ? `: ${s.reason.replace(/^[^:]+:\s*/, "").slice(0, 160)}` : ""}` });
      }
    }
  },

  async tv(g, r, b) {
    const country = g.country ?? regionOf();
    const eps = await step<TvEpisode[]>(r, `Get today's TV schedule (${country})`, A.tv, { country });
    if (!eps) return;
    const seen = new Set<string>();
    const prime = eps
      .filter((e) => e.airtime && e.airtime >= "19:00" && e.airtime <= "22:30" && e.show?.name)
      .filter((e) => (seen.has(e.show!.name) ? false : (seen.add(e.show!.name), true)))
      .sort((a, b2) => (b2.show?.rating?.average ?? 0) - (a.show?.rating?.average ?? 0))
      .slice(0, 6)
      .sort((a, b2) => a.airtime!.localeCompare(b2.airtime!));
    if (!prime.length) b.push({ label: "Tonight", text: "No evening listings found." });
    for (const e of prime) b.push({ label: e.airtime!, text: `${e.show!.name}${e.show?.network?.name ? ` · ${e.show.network.name}` : ""}${e.show?.genres?.length ? ` · ${e.show.genres.slice(0, 2).join(", ")}` : ""}`, href: e.show?.url });
  },

  async news(_g, r, b) {
    const out = await step<{ hits?: HnHit[] }>(r, "Read the Hacker News front page", A.news, { tags: "front_page", hitsPerPage: 8 });
    for (const h of (out?.hits ?? []).sort((a, c) => (c.points ?? 0) - (a.points ?? 0)).slice(0, 6))
      b.push({ label: `${h.points ?? 0} pts`, text: `${h.title}${h.num_comments ? ` · ${h.num_comments} comments` : ""}`, href: h.url || `https://news.ycombinator.com/item?id=${h.objectID}` });
  },

  async grid(g, r, b) {
    const postcode = (g.postcode ?? "SW1A").toUpperCase();
    const out = await step<{ data?: { shortname?: string; data?: GridSlot[] } }>(r, `Get the grid forecast for ${postcode}`, A.grid, { from: iso(new Date()), postcode });
    const slots = (out?.data?.data ?? []).filter((s) => Date.parse(s.to) > Date.now()).slice(0, 48);
    if (slots.length < 4) return void (out && b.push({ label: "Grid", text: "No forecast available for that postcode." }));
    const windows = slots.slice(0, slots.length - 3).map((s, i) => ({ from: s.from, to: slots[i + 3]!.to, avg: avg(slots.slice(i, i + 4).map((x) => x.intensity.forecast)), index: s.intensity.index }));
    const best = windows.reduce((a, c) => (c.avg < a.avg ? c : a));
    const worst = windows.reduce((a, c) => (c.avg > a.avg ? c : a));
    const now = slots[0]!;
    b.push({ label: "Region", text: out?.data?.shortname ?? postcode });
    b.push({ label: "Best time", text: `${fmtWindow(best.from, best.to)}: about ${Math.round(best.avg)} gCO₂/kWh. Run it then.` });
    b.push({ label: "Right now", text: `${now.intensity.forecast} gCO₂/kWh (${now.intensity.index}).` });
    b.push({ label: "Avoid", text: `${fmtWindow(worst.from, worst.to)}: about ${Math.round(worst.avg)} gCO₂/kWh.` });
  },

  async define(g, r, b) {
    const out = await step<DictEntry[]>(r, `Look up "${g.word}"`, A.define, { word: g.word });
    const e = out?.[0];
    if (!e) return void b.push({ label: "Word", text: `No definition found for "${g.word}".` });
    if (e.phonetic) b.push({ label: "Say it", text: e.phonetic });
    for (const m of (e.meanings ?? []).slice(0, 3)) {
      const d = m.definitions?.[0];
      if (d) b.push({ label: m.partOfSpeech ?? "meaning", text: `${d.definition}${d.example ? ` "${d.example}"` : ""}` });
    }
  },

  async convert(g, r, b) {
    const out = await step<{ rates?: Record<string, number>; date?: string }>(r, `Get the ${g.from} → ${g.to} rate`, A.rates, { from: g.from, to: g.to });
    const rate = out?.rates?.[g.to!];
    if (!rate) return;
    b.push({ label: "Result", text: `${fmtNum(g.amount!)} ${g.from} = ${fmtNum(g.amount! * rate)} ${g.to}` });
    b.push({ label: "Rate", text: `1 ${g.from} = ${fmtNum(rate)} ${g.to}, European Central Bank${out?.date ? `, ${fmtDay(out.date)}` : ""}.` });
  },

  async postcode(g, r, b) {
    const out = await step<{ places?: Array<Record<string, string>>; country?: string }>(r, `Look up ${g.postcode}`, A.postcode, { country: g.country ?? "us", postcode: g.postcode });
    const p = out?.places?.[0];
    if (p) b.push({ label: "Place", text: `${p["place name"]}, ${p.state ?? ""} ${out?.country ?? ""}`.trim() });
  },
};

/* ---------- reading the sites' answers ---------- */
type MetForecast = {
  properties?: {
    timeseries?: Array<{
      time: string;
      data: {
        instant: { details: { air_temperature?: number; wind_speed?: number } };
        next_1_hours?: { summary?: { symbol_code?: string }; details?: { precipitation_amount?: number } };
        next_6_hours?: { summary?: { symbol_code?: string }; details?: { precipitation_amount?: number } };
      };
    }>;
  };
};
type Holiday = { startDate: string; name?: { language: string; text: string }[]; nationwide?: boolean };
type TflLine = { name: string; lineStatuses?: { statusSeverity: number; statusSeverityDescription: string; reason?: string }[] };
type TvEpisode = { airtime?: string; show?: { name: string; url?: string; genres?: string[]; rating?: { average?: number | null }; network?: { name?: string } | null } };
type HnHit = { title: string; url?: string; points?: number; num_comments?: number; objectID: string };
type GridSlot = { from: string; to: string; intensity: { forecast: number; index: string } };
type DictEntry = { phonetic?: string; meanings?: { partOfSpeech?: string; definitions?: { definition: string; example?: string }[] }[] };

const round = (n: number) => Math.round(n * 100) / 100;
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const fmtNum = (n: number) => (n >= 100 ? Math.round(n).toLocaleString("en-GB") : n.toLocaleString("en-GB", { maximumFractionDigits: n < 1 ? 4 : 2 }));
const fmtDay = (d: string) => new Date(`${d.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const fmtTime = (d: string) => new Date(d).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" });
const fmtWindow = (a: string, b: string) => {
  const day = new Date(a).toLocaleDateString("en-GB", { weekday: "short", timeZone: "Europe/London" });
  const today = new Date().toLocaleDateString("en-GB", { weekday: "short", timeZone: "Europe/London" });
  return `${day === today ? "Today" : day} ${fmtTime(a)}–${fmtTime(b)}`;
};

const SKY: [RegExp, string][] = [
  [/thunder/, "thunderstorms"], [/heavysnow|snow/, "snow"], [/sleet/, "sleet"], [/heavyrain/, "heavy rain"], [/lightrain/, "light rain"],
  [/rainshowers/, "showers"], [/rain/, "rain"], [/fog/, "fog"], [/clearsky/, "clear skies"], [/fair/, "mostly sunny"], [/partlycloudy/, "partly cloudy"], [/cloudy/, "cloudy"],
];
const sky = (code?: string) => (code ? (SKY.find(([re]) => re.test(code))?.[1] ?? code.replace(/_.*/, "")) : "");

function nowBrief(wx: MetForecast): string {
  const first = wx.properties?.timeseries?.[0];
  if (!first) return "No current reading.";
  const t = first.data.instant.details.air_temperature;
  const code = first.data.next_1_hours?.summary?.symbol_code ?? first.data.next_6_hours?.summary?.symbol_code;
  return `${t !== undefined ? `${Math.round(t)}°C` : ""}${code ? `, ${sky(code)}` : ""}${first.data.instant.details.wind_speed !== undefined ? `, wind ${Math.round(first.data.instant.details.wind_speed)} m/s` : ""}.`;
}

function weatherBrief(wx: MetForecast, tz = "UTC", days = 3): string {
  const byDay = new Map<string, { hi: number; lo: number; rain: number; codes: string[] }>();
  for (const t of wx.properties?.timeseries ?? []) {
    const day = new Date(t.time).toLocaleDateString("en-CA", { timeZone: tz });
    const hour = Number(new Date(t.time).toLocaleTimeString("en-GB", { hour: "2-digit", hour12: false, timeZone: tz }));
    const d = byDay.get(day) ?? { hi: -99, lo: 99, rain: 0, codes: [] };
    const temp = t.data.instant.details.air_temperature;
    if (temp !== undefined) {
      d.hi = Math.max(d.hi, temp);
      d.lo = Math.min(d.lo, temp);
    }
    d.rain += t.data.next_1_hours?.details?.precipitation_amount ?? 0;
    const code = t.data.next_1_hours?.summary?.symbol_code ?? t.data.next_6_hours?.summary?.symbol_code;
    if (code && hour >= 9 && hour <= 18) d.codes.push(code);
    byDay.set(day, d);
  }
  return [...byDay.entries()]
    .slice(0, days)
    .map(([day, d]) => {
      const common = mode(d.codes.map(sky));
      return `${fmtDay(day)} ${Math.round(d.lo)}–${Math.round(d.hi)}°C${common ? `, ${common}` : ""}${d.rain >= 1 ? ` (${Math.round(d.rain)} mm rain)` : ""}`;
    })
    .join(" · ");
}

function mode(xs: string[]): string {
  const c = new Map<string, number>();
  for (const x of xs) if (x) c.set(x, (c.get(x) ?? 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
}

/** The calls an agent connected over MCP would make for this run (shown under each brief). */
export function mcpCalls(steps: Step[]): string {
  return steps
    .filter((s) => s.status !== "skipped")
    .map((s) => JSON.stringify({ method: "tools/call", params: { name: s.action.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64), arguments: s.inputs } }))
    .join("\n");
}
