import type { ApiOp, ApiSpec } from "./spec.js";
import { p } from "./curated-p.js";
import { MORE_PUBLIC, MORE_FOOD, MORE_TRAVEL } from "./curated-more.js";
import { FIN_COMPLIANCE } from "./curated-fin-compliance.js";
import { MKT_WEB } from "./curated-mkt-web.js";
import { MKT_INTEL } from "./curated-mkt-intel.js";
import { FIN_MARKETS } from "./curated-fin-markets.js";
import { ACCOUNTING } from "./curated-accounting.js";
import { TEACHING } from "./curated-teaching.js";
import { DATA_AGENCY } from "./curated-data-agency.js";
import { CONSULTING } from "./curated-consulting.js";
import { ACCOUNTING_2 } from "./curated-accounting-2.js";
import { TEACHING_2 } from "./curated-teaching-2.js";
import { DATA_AGENCY_2 } from "./curated-data-agency-2.js";
import { CONSULTING_2 } from "./curated-consulting-2.js";
import { FINANCE_3 } from "./curated-finance-3.js";

/**
 * Hand-picked, genuinely useful websites. Each one is free, needs no account or key, and its robots.txt
 * allows automated agents on the paths used here (checked by the agent on every run, like any other site).
 * Their API descriptions are written by hand because most of them don't publish one. The agent still tests
 * every action live, again and again, before it is listed; these only decide *which* sites to try.
 */
export interface CuratedSite {
  slug: string;
  name: string;
  description: string;
  category: string;
  homepage: string;
  baseUrl: string;
  ops: Array<Omit<ApiOp, "method" | "blocker" | "description"> & { description?: string }>;
}


const BASE: CuratedSite[] = [
  {
    slug: "tesseract-threat-check",
    name: "Tesseract Threat Check",
    description: "Check whether a website or link is on public malware or phishing blocklists (about 1.4 million known bad domains, updated daily) before opening it or entering details.",
    category: "security",
    homepage: "https://webtesseract.com/app/docs#threat-check",
    baseUrl: "https://webtesseract.com",
    ops: [
      {
        path: "/api/tools/threat-check",
        operationId: "checkDomain",
        summary: "Check a website or link for malware and phishing",
        tags: ["threat"],
        params: [p("domain", "string", "paypal.com", { required: true, description: "A domain or a full link, e.g. login.example.com or https://example.com/page" })],
      },
    ],
  },
  {
    slug: "open-meteo-places",
    name: "Open-Meteo Places",
    description: "Find any city, town or place in the world: its coordinates, country, timezone and population.",
    category: "places",
    homepage: "https://open-meteo.com/en/docs/geocoding-api",
    baseUrl: "https://geocoding-api.open-meteo.com",
    ops: [
      {
        path: "/v1/search",
        operationId: "findPlace",
        summary: "Find a place by name",
        tags: ["place"],
        params: [p("name", "string", "Lisbon", { required: true, description: "Place name, e.g. Lisbon" }), p("count", "integer", 1), p("language", "string", "en")],
      },
    ],
  },
  {
    slug: "met-norway-weather",
    name: "MET Norway Weather",
    description: "Weather forecasts for anywhere on Earth from the Norwegian Meteorological Institute: temperature, rain, wind and conditions, hour by hour.",
    category: "travel",
    homepage: "https://api.met.no/weatherapi/locationforecast/2.0/documentation",
    baseUrl: "https://api.met.no",
    ops: [
      {
        path: "/weatherapi/locationforecast/2.0/compact",
        operationId: "forecast",
        summary: "Weather forecast for a location",
        tags: ["forecast"],
        params: [p("lat", "number", 38.72, { required: true, description: "Latitude" }), p("lon", "number", -9.14, { required: true, description: "Longitude" })],
      },
    ],
  },
  {
    slug: "frankfurter-currency",
    name: "Frankfurter",
    description: "Live and historical currency exchange rates published by the European Central Bank.",
    category: "finance",
    homepage: "https://frankfurter.dev",
    baseUrl: "https://api.frankfurter.dev",
    ops: [
      {
        path: "/v1/latest",
        operationId: "latestRates",
        summary: "Latest exchange rate between currencies",
        tags: ["rates"],
        params: [p("from", "string", "USD", { description: "Currency to convert from (ISO code)" }), p("to", "string", "EUR", { description: "Currency or comma-separated currencies to convert to" })],
      },
      { path: "/v1/currencies", operationId: "currencies", summary: "List supported currencies", tags: ["currencies"], params: [] },
    ],
  },
  {
    slug: "openholidays",
    name: "OpenHolidays",
    description: "Public holidays for European countries, so you know when shops, offices and transport run differently.",
    category: "travel",
    homepage: "https://www.openholidaysapi.org",
    baseUrl: "https://openholidaysapi.org",
    ops: [
      {
        path: "/PublicHolidays",
        operationId: "publicHolidays",
        summary: "Public holidays in a country between two dates",
        tags: ["holidays"],
        params: [
          p("countryIsoCode", "string", "PT", { required: true, description: "Two-letter country code" }),
          p("validFrom", "string", "2026-12-01", { required: true, description: "First date (YYYY-MM-DD)" }),
          p("validTo", "string", "2026-12-31", { required: true, description: "Last date (YYYY-MM-DD)" }),
          p("languageIsoCode", "string", "EN"),
        ],
      },
      { path: "/Countries", operationId: "countries", summary: "Countries with holiday data", tags: ["countries"], params: [p("languageIsoCode", "string", "EN")] },
    ],
  },
  {
    slug: "tfl-london",
    name: "Transport for London",
    description: "Live status of London's Tube, Overground, Elizabeth line, DLR and trams: delays, closures and planned works.",
    category: "travel",
    homepage: "https://api.tfl.gov.uk",
    baseUrl: "https://api.tfl.gov.uk",
    ops: [
      {
        path: "/Line/Mode/{modes}/Status",
        operationId: "lineStatus",
        summary: "Live line status by transport mode",
        tags: ["status"],
        params: [p("modes", "string", "tube", { in: "path", description: "tube, overground, elizabeth-line, dlr or tram" })],
      },
    ],
  },
  {
    slug: "hacker-news",
    name: "Hacker News",
    description: "What the technology world is reading and discussing right now, and search across every Hacker News story.",
    category: "media",
    homepage: "https://hn.algolia.com/api",
    baseUrl: "https://hn.algolia.com",
    ops: [
      {
        path: "/api/v1/search",
        operationId: "frontPage",
        summary: "Front page stories, or search stories",
        tags: ["stories"],
        params: [p("tags", "string", "front_page", { description: "front_page, story, ask_hn or show_hn" }), p("query", "string", "", { description: "Words to search for" }), p("hitsPerPage", "integer", 8)],
      },
    ],
  },
  {
    slug: "tvmaze",
    name: "TVmaze",
    description: "TV listings and shows: what's on today in your country, and details for any series.",
    category: "entertainment",
    homepage: "https://www.tvmaze.com/api",
    baseUrl: "https://api.tvmaze.com",
    ops: [
      { path: "/schedule", operationId: "schedule", summary: "What's on TV today in a country", tags: ["schedule"], params: [p("country", "string", "GB", { description: "Two-letter country code" })] },
      { path: "/search/shows", operationId: "searchShows", summary: "Find a TV show", tags: ["shows"], params: [p("q", "string", "severance", { required: true })] },
    ],
  },
  {
    slug: "free-dictionary",
    name: "Free Dictionary",
    description: "English definitions, pronunciations, synonyms and example sentences.",
    category: "text",
    homepage: "https://dictionaryapi.dev",
    baseUrl: "https://api.dictionaryapi.dev",
    ops: [{ path: "/api/v2/entries/en/{word}", operationId: "define", summary: "Define an English word", tags: ["definition"], params: [p("word", "string", "serendipity", { in: "path" })] }],
  },
  {
    slug: "zippopotam",
    name: "Zippopotam",
    description: "Turn a postal code into a place name and coordinates, for 60 countries.",
    category: "places",
    homepage: "https://www.zippopotam.us",
    baseUrl: "https://api.zippopotam.us",
    ops: [
      {
        path: "/{country}/{postcode}",
        operationId: "postcode",
        summary: "Look up a postal code",
        tags: ["postcode"],
        params: [p("country", "string", "us", { in: "path", description: "Two-letter country code" }), p("postcode", "string", "90210", { in: "path" })],
      },
    ],
  },
  {
    slug: "carbon-intensity-uk",
    name: "Carbon Intensity (UK)",
    description: "How clean Great Britain's electricity is now and over the next day, by postcode, from the National Energy System Operator.",
    category: "data",
    homepage: "https://carbonintensity.org.uk",
    baseUrl: "https://api.carbonintensity.org.uk",
    ops: [
      { path: "/intensity", operationId: "now", summary: "Carbon intensity of GB electricity right now", tags: ["intensity"], params: [] },
      {
        path: "/regional/intensity/{from}/fw48h/postcode/{postcode}",
        operationId: "forecast48h",
        summary: "Grid carbon intensity forecast for a postcode, half-hour by half-hour, for two days",
        tags: ["forecast"],
        params: [
          p("from", "string", "2026-12-04", { in: "path", description: "Start date (YYYY-MM-DD)" }),
          p("postcode", "string", "RG10", { in: "path", description: "Outward part of a UK postcode, e.g. SW1A" }),
        ],
      },
    ],
  },
];

/** Found by research agents, then robots-checked and live-tested by the site agent like every other site. */
const DROP = new Set([
  "jolpica-f1",
  "world-universities",
  "open-notify-iss",
  "launch-library-rockets",
  // SEC's fair-access policy asks automated clients to put contact details in the User-Agent. This agent sends a
  // generic one by design, so EDGAR stays out until the operator chooses to supply a contact address.
  "sec-edgar-company-data",
  "sec-edgar-full-text-search",
]);

/**
 * Finance and marketing workflow sources (company registers, compliance checks, rates, SEO and email tools,
 * market and competitor signals). Several researchers covered overlapping ground, so when two entries from
 * different lists use the same host, the one with more actions is kept.
 */
const WORKFLOW_LISTS: CuratedSite[][] = [FIN_COMPLIANCE, MKT_WEB, MKT_INTEL, FIN_MARKETS, ACCOUNTING, TEACHING, DATA_AGENCY, CONSULTING, ACCOUNTING_2, TEACHING_2, DATA_AGENCY_2, CONSULTING_2, FINANCE_3];
const WORKFLOW: CuratedSite[] = (() => {
  const best = new Map<string, { site: CuratedSite; list: number }>();
  const out: CuratedSite[] = [];
  WORKFLOW_LISTS.forEach((list, li) => {
    for (const site of list) {
      // Esri's shared hosting puts many separate organisations on one host, so there the whole address is the key.
      const u = new URL(site.baseUrl);
      const host = /(^|\.)arcgis\.com$/.test(u.hostname) ? `${u.hostname}${u.pathname}`.toLowerCase() : u.hostname;
      const prev = best.get(host);
      if (prev && prev.list !== li) {
        if (site.ops.length > prev.site.ops.length) {
          out[out.indexOf(prev.site)] = site;
          best.set(host, { site, list: li });
        }
        continue;
      }
      if (!prev) best.set(host, { site, list: li });
      out.push(site);
    }
  });
  return out;
})();

export const CURATED: CuratedSite[] = (() => {
  const seen = new Set<string>();
  return [...BASE, ...MORE_TRAVEL, ...MORE_FOOD, ...MORE_PUBLIC, ...WORKFLOW].filter((s) => !DROP.has(s.slug) && !seen.has(s.slug) && (seen.add(s.slug), true));
})();

export function curatedSpec(site: CuratedSite): ApiSpec {
  return {
    title: site.name,
    description: site.description,
    baseUrl: site.baseUrl,
    ops: site.ops.map((o) => ({ ...o, method: "GET", description: o.description ?? o.summary, blocker: null })),
  };
}
