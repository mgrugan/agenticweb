import { politeGet } from "./http.js";
import { p } from "./curated-p.js";
import { slugFor } from "./scout.js";
import type { ApiOp, ApiSpec } from "./spec.js";

/**
 * Open-data portals. Hundreds of cities, regions and governments run their data portal on one of a few
 * platforms, and every portal on a platform speaks the same API. So one description template covers all of
 * them: the agent fills in each portal's address and its most popular datasets, then tests every action live
 * like any other site (robots.txt, three calls, stable JSON). Only public, keyless read endpoints are used.
 *
 * Platforms covered: OpenDataSoft (Explore API v2.1) and CKAN (Action API v3).
 * Portals are found in two public directories: the OpenDataSoft hub (data.opendatasoft.com, which lists the
 * portals whose datasets it federates) and dataportals.org (a community list of ~700 portals).
 */
export interface PortalCandidate {
  slug: string;
  platform: "opendatasoft" | "ckan";
  origin: string; // https://data.example.org
  apiBase: string; // e.g. https://data.example.org/api/3/action
  title: string | null;
}

const DATAPORTALS = "https://dataportals.org/api/data.json";
const ODS_HUB = "https://data.opendatasoft.com/api/explore/v2.1/catalog/facets";

// Well-known CKAN portals that the directory lists incompletely or under another address.
const KNOWN_CKAN = [
  "https://open.canada.ca/data/api/3/action",
  "https://ckan.opendata.swiss/api/3/action",
  "https://www.data.gv.at/katalog/api/3/action",
  "https://data.gov.au/data/api/3/action",
  "https://data.boston.gov/api/3/action",
  "https://data.wprdc.org/api/3/action",
  "https://data.ca.gov/api/3/action",
  "https://www.dati.gov.it/opendata/api/3/action",
  "https://data.gov.ie/api/3/action",
  "https://catalogue.data.govt.nz/api/3/action",
  "https://data.nsw.gov.au/data/api/3/action",
  "https://data.qld.gov.au/api/3/action",
  "https://discover.data.vic.gov.au/api/3/action",
  "https://data.sa.gov.au/data/api/3/action",
  "https://opendata.nhsbsa.net/api/3/action",
  "https://open.africa/api/3/action",
  "https://data.humdata.org/api/3/action",
  "https://offenedaten.de/api/3/action",
  "https://www.opendata.dk/api/3/action",
  "https://data.europa.eu/data/api/3/action",
];

const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");

export async function portalCandidates(): Promise<PortalCandidate[]> {
  const out = new Map<string, PortalCandidate>();
  const add = (c: Omit<PortalCandidate, "slug">) => {
    const h = host(c.origin);
    if (!out.has(h)) out.set(h, { ...c, slug: `${slugFor(h)}-data`.slice(0, 60) });
  };

  // 1. OpenDataSoft hub: every portal whose datasets it federates.
  for (let offset = 0; offset < 2000; offset += 100) {
    const res = await politeGet(`${ODS_HUB}?facet=source_domain_address&limit=100&offset=${offset}`, { timeoutMs: 30_000 }).catch(() => null);
    const facets = (res?.body as { facets?: Array<{ facets: Array<{ value: string }> }> } | undefined)?.facets?.[0]?.facets ?? [];
    for (const f of facets) {
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(f.value)) continue;
      const origin = `https://${f.value}`;
      add({ platform: "opendatasoft", origin, apiBase: `${origin}/api/explore/v2.1`, title: null });
    }
    if (facets.length < 100) break;
  }

  // 2. dataportals.org: CKAN and OpenDataSoft portals.
  const dir = await politeGet(DATAPORTALS, { maxBytes: 20_000_000, timeoutMs: 60_000 }).catch(() => null);
  const entries = Object.values((dir?.body ?? {}) as Record<string, { title?: string; url?: string; api_endpoint?: string; api_type?: string; generator?: string }>);
  for (const e of entries) {
    const kind = `${e.api_type ?? ""} ${e.generator ?? ""}`.toLowerCase();
    const raw = (e.api_endpoint || e.url || "").trim();
    if (!/^https?:\/\//.test(raw)) continue;
    let u: URL;
    try {
      u = new URL(raw.replace(/^http:/, "https:"));
    } catch {
      continue;
    }
    if (kind.includes("ckan")) {
      // ".../api", ".../api/3", ".../api/" → ".../api/3/action"
      const prefix = u.pathname.includes("/api") ? u.pathname.slice(0, u.pathname.indexOf("/api")) : u.pathname.replace(/\/(dataset|home)?\/?$/, "");
      add({ platform: "ckan", origin: u.origin, apiBase: `${u.origin}${prefix}/api/3/action`, title: e.title ?? null });
    } else if (kind.includes("opendatasoft")) {
      add({ platform: "opendatasoft", origin: u.origin, apiBase: `${u.origin}/api/explore/v2.1`, title: e.title ?? null });
    }
  }
  for (const apiBase of KNOWN_CKAN) add({ platform: "ckan", origin: new URL(apiBase).origin, apiBase, title: null });
  return [...out.values()];
}

/* ---------------------------------------------------------------- descriptions */

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const plain = (s: unknown) =>
  String(s ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
/** One distinctive word from a title, used as a search example that is known to match. */
const keyword = (title: string) =>
  title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^A-Za-z]+/)
    .filter((w) => w.length >= 5)
    .sort((a, b) => b.length - a.length)[0]
    ?.toLowerCase() ?? "data";

const op = (o: Omit<ApiOp, "method" | "blocker" | "description"> & { description?: string }): ApiOp => ({ ...o, method: "GET", description: o.description ?? o.summary, blocker: null });

interface Built {
  spec: ApiSpec;
  name: string;
}

async function odsSpec(c: PortalCandidate): Promise<Built | string> {
  const res = await politeGet(`${c.apiBase}/catalog/datasets?limit=20&order_by=${encodeURIComponent("explore.popularity_score desc")}`, { timeoutMs: 20_000, maxBytes: 4_000_000 }).catch(
    (e: Error) => ({ status: 0, body: null, text: e.message }),
  );
  const list = (res.body as { results?: Array<{ dataset_id: string; has_records?: boolean; metas?: { default?: { title?: string; description?: string; records_count?: number } } }> } | null)?.results;
  if (res.status !== 200 || !list) return `not an OpenDataSoft portal (HTTP ${res.status})`;
  const top = list.filter((d) => d.has_records !== false && (d.metas?.default?.records_count ?? 1) > 0 && /^[\w.-]+$/.test(d.dataset_id)).slice(0, 4);
  if (!top.length) return "portal has no public datasets with records";
  const portal = c.title ?? host(c.origin);
  const firstTitle = plain(top[0]!.metas?.default?.title ?? top[0]!.dataset_id);
  const where = (example?: string) =>
    p("where", "string", example, {
      description: 'Filter. Plain text in double quotes searches everything, e.g. "bike"; or a condition such as year >= 2020.',
    });
  const ops: ApiOp[] = [
    op({
      path: "/catalog/datasets",
      operationId: "searchDatasets",
      summary: `Search the datasets published on ${portal}`,
      tags: ["datasets"],
      params: [where(`"${keyword(firstTitle)}"`), p("limit", "integer", 10, { description: "How many datasets (max 100)" })],
    }),
    op({
      path: "/catalog/datasets/{dataset_id}/records",
      operationId: "datasetRecords",
      summary: `Get rows from any dataset on ${portal}`,
      tags: ["records"],
      params: [p("dataset_id", "string", top[0]!.dataset_id, { in: "path", description: "Dataset id, from Search datasets" }), where(), p("limit", "integer", 10, { description: "How many rows (max 100)" }), p("order_by", "string", undefined, { description: "Sort, e.g. date desc" })],
    }),
    ...top.map((d, i) => {
      const title = plain(d.metas?.default?.title ?? d.dataset_id);
      return op({
        path: `/catalog/datasets/${d.dataset_id}/records`,
        operationId: `top${i + 1}`,
        summary: clip(title, 90),
        description: clip(plain(d.metas?.default?.description) || title, 380),
        tags: [`top${i + 1}`],
        params: [where(), p("limit", "integer", 10, { description: "How many rows (max 100)" }), p("order_by", "string", undefined, { description: "Sort, e.g. date desc" })],
      });
    }),
  ];
  return { name: portal, spec: { title: portal, description: `Open data published by ${portal}: search its datasets and read their rows.`, baseUrl: c.apiBase, ops } };
}

async function ckanSpec(c: PortalCandidate): Promise<Built | string> {
  const res = await politeGet(`${c.apiBase}/package_search?rows=10&sort=${encodeURIComponent("views_recent desc")}`, { timeoutMs: 20_000, maxBytes: 6_000_000 }).catch((e: Error) => ({
    status: 0,
    body: null,
    text: e.message,
  }));
  type Pkg = { name: string; title?: string; notes?: string; resources?: Array<{ id: string; datastore_active?: boolean; name?: string }> };
  let body = res.body as { success?: boolean; result?: { results?: Pkg[] } } | null;
  if (res.status !== 200 || !body?.success) {
    // Some older CKAN versions reject the sort field.
    const retry = await politeGet(`${c.apiBase}/package_search?rows=10`, { timeoutMs: 20_000, maxBytes: 6_000_000 }).catch(() => null);
    body = (retry?.body ?? null) as typeof body;
    if (retry?.status !== 200 || !body?.success) return `not a CKAN portal (HTTP ${retry?.status ?? res.status})`;
  }
  const pkgs = body.result?.results ?? [];
  if (!pkgs.length) return "portal has no public datasets";
  const portal = c.title ?? host(c.origin);
  const first = pkgs[0]!;
  const tables = pkgs.flatMap((pk) => (pk.resources ?? []).filter((r) => r.datastore_active).map((r) => ({ pk, r }))).slice(0, 3);
  const ops: ApiOp[] = [
    op({
      path: "/package_search",
      operationId: "searchDatasets",
      summary: `Search the datasets published on ${portal}`,
      tags: ["datasets"],
      params: [p("q", "string", keyword(plain(first.title ?? first.name)), { description: "Words to search for" }), p("rows", "integer", 10, { description: "How many datasets (max 1000)" })],
    }),
    op({
      path: "/package_show",
      operationId: "getDataset",
      summary: `Get a dataset's details and download links on ${portal}`,
      tags: ["dataset"],
      params: [p("id", "string", first.name, { required: true, description: "Dataset name or id, from Search datasets" })],
    }),
  ];
  if (tables.length) {
    ops.push(
      op({
        path: "/datastore_search",
        operationId: "tableRows",
        summary: `Get rows from any data table on ${portal}`,
        tags: ["rows"],
        params: [p("resource_id", "string", tables[0]!.r.id, { required: true, description: "Table (resource) id, from a dataset's details" }), p("q", "string", undefined, { description: "Words to search for in the rows" }), p("limit", "integer", 10, { description: "How many rows" })],
      }),
    );
  }
  return { name: portal, spec: { title: portal, description: `Open data published by ${portal}: search its datasets, see their details and download links${tables.length ? ", and read rows from its data tables" : ""}.`, baseUrl: c.apiBase, ops } };
}

export async function portalSpec(c: PortalCandidate): Promise<Built | string> {
  return c.platform === "opendatasoft" ? odsSpec(c) : ckanSpec(c);
}
