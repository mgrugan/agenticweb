"use client";

import type { ExecutionResultDTO } from "@iae/shared-types";
import { consumerApi } from "./lib";

/**
 * Goals: one sentence in, an outcome out. The agent turns the sentence into a plan of tested actions
 * on different websites, runs them in order (feeding what one step learns into the next), and writes a
 * short brief from the verified results. Every step is an ordinary tested action, exactly what an
 * agent connected over MCP or REST would call, so the trace shown under each brief is the real thing.
 */

export type GoalKind = "trip" | "weather" | "tube" | "tv" | "news" | "grid" | "define" | "convert" | "postcode" | "stock" | "fxbest" | "market" | "odds";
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
  symbol?: string;
  date?: string;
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
  stockFind: "finance.robinhood_market_dat_stocks.search",
  stockFacts: "finance.robinhood_market_dat_stocks.get",
  stockEarnings: "finance.robinhood_market_dat_earnings.list",
  marketHours: "finance.robinhood_market_dat_calendar.get",
  wise: "finance.wise_exchange_rates_fx.get",
  openEr: "finance.open_er_api_fx.get",
  polymarket: "finance.polymarket_predictio_search.search",
  manifold: "finance.manifold_markets_search.search",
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
  [A.stockFind]: "Robinhood market data",
  [A.stockFacts]: "Robinhood market data",
  [A.stockEarnings]: "Robinhood market data",
  [A.marketHours]: "Robinhood market data",
  [A.wise]: "Wise",
  [A.openEr]: "ExchangeRate-API (open)",
  [A.polymarket]: "Polymarket",
  [A.manifold]: "Manifold Markets",
};

/** Example goals shown to people: each one is a real multi-step run. */
export const EXAMPLE_GOALS: { label: string; send: string }[] = [
  { label: "Plan a weekend in Lisbon", send: "Plan a weekend in Lisbon" },
  { label: "Is the Tube running?", send: "Is the London Tube running right now?" },
  { label: "When should I run my dishwasher? (SW1A)", send: "When is the best time to run my dishwasher in SW1A?" },
  { label: "What's big in tech today?", send: "What's big in tech today?" },
  { label: "What's on TV tonight?", send: "What's on TV tonight?" },
  { label: "Convert 250 USD to JPY", send: "Convert 250 USD to JPY" },
  { label: "Brief me on Apple stock", send: "Brief me on Apple stock" },
  { label: "Best rate for 1000 USD to EUR", send: "Compare rates for 1000 USD to EUR" },
  { label: "Is the stock market open tomorrow?", send: "Is the stock market open tomorrow?" },
  { label: "Odds of a Fed rate cut", send: "What are the odds of a Fed rate cut?" },
];

/* ---------- understanding a sentence (free, no model) ---------- */
const clean = (s: string) => s.replace(/[?.!]+$/, "").replace(/\b(please|right now|today|tonight|this weekend|next weekend|next week)\b/gi, "").replace(/\s+/g, " ").trim();
const UK_OUTWARD = /\b([A-Z]{1,2}\d[A-Z\d]?)(?:\s*\d[A-Z]{2})?\b/i;

export function parseGoal(input: string): Goal | null {
  const t = input.trim();
  const l = t.toLowerCase();
  let m: RegExpMatchArray | null;
  const pair = t.match(/(\d+(?:[.,]\d+)?)\s*([A-Za-z]{3})\s+(?:to|in|into)\s+([A-Za-z]{3})\b/);
  if (pair && /\b(best|compare|comparison|cheapest|better|who has)\b/.test(l))
    return { kind: "fxbest", amount: Number(pair[1]!.replace(",", ".")), from: pair[2]!.toUpperCase(), to: pair[3]!.toUpperCase() };
  if (/\b(stock market|stock exchange|markets?|nyse|nasdaq|wall street)\b.*\b(open|closed?|hours|holiday|trading)\b|^market hours\b/.test(l)) {
    const day = t.match(/\b(\d{4}-\d{2}-\d{2})\b/);
    return { kind: "market", date: day ? day[1]! : iso(addDays(new Date(), /\btomorrow\b/.test(l) ? 1 : 0)) };
  }
  if ((m = t.match(/^(?:what(?:'s| is| are) the )?(?:odds|chances?|probability|likelihood)\s+(?:of|that|on|for)?\s*(.{3,80})$/i)) || (m = t.match(/^how likely (?:is|are) (?:it that )?(.{3,80})$/i)))
    return { kind: "odds", query: clean(m[1]!).replace(/^(an?|the)\s+/i, "") };
  if (/\b(stocks?|shares?|ticker|earnings|market cap)\b/.test(l)) {
    const tick = t.match(/\b([A-Z]{1,5})\b(?!\s*(?:to|in)\s+[A-Z]{3}\b)/g)?.find((w) => !STOP_TICKERS.has(w));
    const name = clean(t)
      .replace(/\b(brief me on|brief on|tell me about|how is|how are|how's|what about|is|are|the|doing|stocks?|shares?|ticker|earnings|market cap|price|of|for|on|a|an|my|me|give|quick|brief|when|next|report)\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (tick) return { kind: "stock", symbol: tick };
    if (name.length >= 2) return { kind: "stock", query: name };
  }
  if ((m = pair))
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

/** Capitalised words that are not tickers. */
const STOP_TICKERS = new Set(["I", "A", "US", "USA", "UK", "EU", "CEO", "IPO", "ETF", "GDP", "FED", "SEC", "NYSE", "AI", "PE", "EPS", "USD", "EUR", "GBP", "JPY"]);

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
    case "stock": return `Stock brief: ${g.symbol ?? g.query}`;
    case "fxbest": return `Best rate: ${g.amount} ${g.from} to ${g.to}`;
    case "market": return `US stock market on ${fmtDay(g.date ?? iso(new Date()))}`;
    case "odds": return `Market odds: ${g.query}`;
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

  /* A company brief from several tested actions on one site, each feeding the next. */
  async stock(g, r, b) {
    let symbol = g.symbol;
    if (!symbol) {
      const found = await step<{ results?: RhInstrument[] }>(r, `Find "${g.query}" among US-listed stocks`, A.stockFind, { query: g.query });
      const hit = found?.results?.find((x) => x.state === "active" && x.type === "stock") ?? found?.results?.[0];
      if (!hit) return void (found && b.push({ label: "Company", text: `I couldn't find a US-listed stock matching "${g.query}".` }));
      symbol = hit.symbol;
    }
    const f = await step<RhFundamentals>(r, `Get ${symbol} fundamentals`, A.stockFacts, { symbol });
    if (!f) return;
    const n = (v?: string | null) => (v === null || v === undefined || v === "" ? null : Number(v));
    b.push({ label: "Company", text: `${symbol}${f.sector ? ` · ${f.sector}` : ""}${f.headquarters_city ? ` · ${f.headquarters_city}${f.headquarters_state ? `, ${f.headquarters_state}` : ""}` : ""}${f.ceo ? ` · CEO ${f.ceo}` : ""}`, href: `https://robinhood.com/us/en/stocks/${symbol}/` });
    const cap = n(f.market_cap);
    if (cap) b.push({ label: "Size", text: `Market value ${fmtMoney(cap)}${n(f.pe_ratio) ? ` · P/E ${n(f.pe_ratio)!.toFixed(1)}` : ""}${n(f.dividend_yield) ? ` · dividend yield ${n(f.dividend_yield)!.toFixed(2)}%` : ""}` });
    if (n(f.open) && n(f.high) && n(f.low)) b.push({ label: `Last session${f.market_date ? ` (${fmtDay(f.market_date)})` : ""}`, text: `Opened $${n(f.open)!.toFixed(2)}, range $${n(f.low)!.toFixed(2)}–$${n(f.high)!.toFixed(2)}${n(f.volume) ? `, ${fmtMoney(n(f.volume)!).replace("$", "")} shares traded` : ""}.` });
    if (n(f.high_52_weeks) && n(f.low_52_weeks)) b.push({ label: "52 weeks", text: `Low $${n(f.low_52_weeks)!.toFixed(2)}${f.low_52_weeks_date ? ` (${fmtDay(f.low_52_weeks_date)})` : ""} · high $${n(f.high_52_weeks)!.toFixed(2)}${f.high_52_weeks_date ? ` (${fmtDay(f.high_52_weeks_date)})` : ""}` });
    const e = await step<{ results?: RhEarnings[] }>(r, `Get ${symbol} earnings history`, A.stockEarnings, { symbol });
    const reports = (e?.results ?? []).filter((x) => x.report?.date).sort((x, y) => x.report!.date.localeCompare(y.report!.date));
    const today = iso(new Date());
    const next = reports.find((x) => x.report!.date >= today);
    const last = [...reports].reverse().find((x) => x.report!.date < today && x.eps?.actual);
    if (last) {
      const act = Number(last.eps!.actual);
      const est = last.eps!.estimate ? Number(last.eps!.estimate) : null;
      b.push({ label: "Last earnings", text: `${fmtDay(last.report!.date)}: earned $${act.toFixed(2)} a share${est !== null ? `, ${act >= est ? "beating" : "missing"} the $${est.toFixed(2)} estimate` : ""}.` });
    }
    if (next) b.push({ label: "Next earnings", text: `${fmtDay(next.report!.date)}${next.report!.timing === "pm" ? ", after the close" : next.report!.timing === "am" ? ", before the open" : ""}${next.report!.verified ? "" : " (not yet confirmed)"}.` });
    const hours = await step<RhHours>(r, "Check whether the market is open today", A.marketHours, { exchange: "XNYS", date: today });
    if (hours) b.push({ label: "Market today", text: hoursText(hours) });
    b.push({ label: "Note", text: "Figures are from the last completed trading session, not a live quote. This is information, not investment advice." });
  },

  /* The same question asked of several independent sources, then ranked: the pattern behind any "find the best" goal. */
  async fxbest(g, r, b) {
    const amount = g.amount ?? 1000;
    const quotes: { source: string; rate: number; note: string }[] = [];
    const wise = await step<{ value?: number }>(r, `Ask Wise for ${g.from} → ${g.to}`, A.wise, { source: g.from, target: g.to });
    if (wise?.value) quotes.push({ source: "Wise", rate: wise.value, note: "live mid-market rate" });
    const ecb = await step<{ rates?: Record<string, number>; date?: string }>(r, `Ask the European Central Bank reference rate`, A.rates, { from: g.from, to: g.to });
    if (ecb?.rates?.[g.to!]) quotes.push({ source: "European Central Bank", rate: ecb.rates[g.to!]!, note: `daily reference rate${ecb.date ? `, ${fmtDay(ecb.date)}` : ""}` });
    const er = await step<{ rates?: Record<string, number> }>(r, `Ask ExchangeRate-API`, A.openEr, { base: g.from });
    if (er?.rates?.[g.to!]) quotes.push({ source: "ExchangeRate-API", rate: er.rates[g.to!]!, note: "daily blended rate" });
    if (!quotes.length) return;
    quotes.sort((x, y) => y.rate - x.rate);
    quotes.forEach((q, i) => b.push({ label: `${i + 1}. ${q.source}`, text: `${fmtNum(amount)} ${g.from} = ${fmtNum(amount * q.rate)} ${g.to} (1 ${g.from} = ${fmtNum(q.rate)} ${g.to}, ${q.note})` }));
    if (quotes.length > 1) {
      const spread = ((quotes[0]!.rate - quotes.at(-1)!.rate) / quotes.at(-1)!.rate) * 100;
      b.push({ label: "Spread", text: `${spread.toFixed(2)}% between the highest and lowest of ${quotes.length} sources (${fmtNum(amount * (quotes[0]!.rate - quotes.at(-1)!.rate))} ${g.to} on this amount).` });
    }
    b.push({ label: "Note", text: "These are reference rates before any provider's fee or markup; what you receive depends on who you send with." });
  },

  async market(g, r, b) {
    const date = g.date ?? iso(new Date());
    const nyse = await step<RhHours>(r, `Check the New York Stock Exchange on ${fmtDay(date)}`, A.marketHours, { exchange: "XNYS", date });
    if (nyse) b.push({ label: "NYSE", text: hoursText(nyse) });
    const nasdaq = await step<RhHours>(r, `Check Nasdaq on ${fmtDay(date)}`, A.marketHours, { exchange: "XNAS", date });
    if (nasdaq) b.push({ label: "Nasdaq", text: hoursText(nasdaq) });
    const h = nyse ?? nasdaq;
    if (h?.is_open && h.extended_opens_at && h.extended_closes_at) b.push({ label: "Extended hours", text: `${fmtEt(h.extended_opens_at)}–${fmtEt(h.extended_closes_at)} Eastern.` });
  },

  /* Two independent prediction markets asked the same question, most-traded first. */
  async odds(g, r, b) {
    const q = g.query ?? "";
    const poly = await step<{ events?: PolyEvent[] }>(r, `Search Polymarket for "${q}"`, A.polymarket, { q });
    const events = (poly?.events ?? []).filter((e) => e.active && !e.closed).sort((x, y) => (y.volume ?? 0) - (x.volume ?? 0)).slice(0, 2);
    for (const e of events) {
      const lines = (e.markets ?? [])
        .map((m) => ({ name: m.groupItemTitle || m.question || "", yes: yesPrice(m.outcomePrices) }))
        .filter((m) => m.yes !== null)
        .sort((x, y) => y.yes! - x.yes!)
        .slice(0, 4)
        .map((m) => `${m.name.slice(0, 60)}: ${Math.round(m.yes! * 100)}%`);
      if (lines.length) b.push({ label: "Polymarket", text: `${e.title}${e.volume ? ` ($${fmtMoney(e.volume).replace("$", "")} traded)` : ""}. ${lines.join(" · ")}`, href: e.slug ? `https://polymarket.com/event/${e.slug}` : undefined });
    }
    const mani = await step<ManifoldMarket[]>(r, `Search Manifold for "${q}"`, A.manifold, { term: q, limit: 5 });
    for (const m of (mani ?? []).filter((x) => !x.isResolved && typeof x.probability === "number").sort((x, y) => (y.volume ?? 0) - (x.volume ?? 0)).slice(0, 2))
      b.push({ label: "Manifold", text: `${m.question}: ${Math.round(m.probability! * 100)}% (play money, ${m.uniqueBettorCount ?? 0} traders)`, href: m.url });
    if (b.length) b.push({ label: "Note", text: "Prices are what traders are paying right now, read as a probability. They move, and they can be wrong." });
    else if (poly || mani) b.push({ label: "Markets", text: `No open market found for "${q}".` });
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
type RhInstrument = { symbol: string; simple_name?: string; name?: string; state?: string; type?: string };
type RhFundamentals = {
  open?: string; high?: string; low?: string; volume?: string; market_date?: string; high_52_weeks?: string; high_52_weeks_date?: string; low_52_weeks?: string; low_52_weeks_date?: string;
  dividend_yield?: string | null; market_cap?: string; pe_ratio?: string | null; ceo?: string; headquarters_city?: string; headquarters_state?: string; sector?: string;
};
type RhEarnings = { eps?: { estimate?: string | null; actual?: string | null }; report?: { date: string; timing?: string; verified?: boolean } };
type RhHours = { date: string; is_open: boolean; opens_at?: string | null; closes_at?: string | null; extended_opens_at?: string | null; extended_closes_at?: string | null };
type PolyEvent = { title: string; slug?: string; active?: boolean; closed?: boolean; volume?: number; markets?: { question?: string; groupItemTitle?: string; outcomePrices?: string }[] };
type ManifoldMarket = { question: string; url?: string; probability?: number; volume?: number; isResolved?: boolean; uniqueBettorCount?: number };
type DictEntry = { phonetic?: string; meanings?: { partOfSpeech?: string; definitions?: { definition: string; example?: string }[] }[] };

const round = (n: number) => Math.round(n * 100) / 100;
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const fmtNum = (n: number) => (n >= 100 ? Math.round(n).toLocaleString("en-GB") : n.toLocaleString("en-GB", { maximumFractionDigits: n < 1 ? 4 : 2 }));
const fmtDay = (d: string) => new Date(`${d.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const fmtEt = (d: string) => new Date(d).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
const fmtMoney = (n: number) => (n >= 1e12 ? `$${(n / 1e12).toFixed(2)} trillion` : n >= 1e9 ? `$${(n / 1e9).toFixed(1)} billion` : n >= 1e6 ? `$${(n / 1e6).toFixed(1)} million` : `$${Math.round(n).toLocaleString("en-US")}`);
const hoursText = (h: RhHours) =>
  h.is_open && h.opens_at && h.closes_at
    ? `Open ${fmtEt(h.opens_at)}–${fmtEt(h.closes_at)} Eastern on ${fmtDay(h.date)}${fmtEt(h.closes_at) !== "4:00 PM" ? " (early close)" : ""}.`
    : `Closed on ${fmtDay(h.date)}.`;
/** Polymarket sends outcome prices as a JSON string like '["0.62","0.38"]'; the first is "yes". */
function yesPrice(raw?: string): number | null {
  try {
    const v = Number((JSON.parse(raw ?? "") as string[])[0]);
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}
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
