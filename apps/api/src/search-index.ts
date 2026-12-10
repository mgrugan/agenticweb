import { actionsByKeys, actionsForIndex, searchActions, type Database } from "@iae/database";
import { indexBuilder, lookupWithTotal, type ActionDTO, type ActionSearchRequest, type LookupIndex, type Paginated } from "@iae/shared-types";
import { getHeapStatistics } from "node:v8";
import { sql } from "drizzle-orm";

/**
 * Action search answered from memory instead of the database.
 *
 * The API keeps a compact index of every usable action (its words, plus a few fields per action) and
 * finds matches in milliseconds however large the library grows. Only the handful of actions returned
 * are then read from the database, by key. The index is loaded a page at a time so the server never
 * stalls, and is rebuilt only when the library has changed. Until the first build finishes, or for a
 * request the index cannot answer, search goes to the database as before.
 */
export type Slim = { key: string; serviceSlug: string; category: string; sideEffect: string; needsInput: boolean };

const CHECK_MS = 15 * 60_000;
const RETRY_MS = 2 * 60_000;
const PAGE = 5_000;
const MAX_ACTIONS = Number(process.env.SEARCH_INDEX_MAX_ACTIONS ?? 500_000);
/** At most this many organisations get an index, so memory stays bounded. */
const MAX_ORGS = 2;

type Entry = { index: LookupIndex<Slim> | null; signature: string; checkedAt: number; working: Promise<void> | null };
const entries = new Map<string, Entry>();
type Log = (msg: string, extra?: Record<string, unknown>) => void;

const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * The index must never be what runs the server out of memory. It is only built while the heap has
 * clear room, and a build is given up (search stays on the database) if the heap fills while it runs.
 */
const MB = 1_048_576;
const FREE_MB_TO_START = Number(process.env.SEARCH_INDEX_FREE_MB ?? 100);
const FREE_MB_TO_STOP = 40;
function heap(): { usedMb: number; limitMb: number; freeMb: number } {
  const h = getHeapStatistics();
  return { usedMb: Math.round(h.used_heap_size / MB), limitMb: Math.round(h.heap_size_limit / MB), freeMb: Math.round((h.heap_size_limit - h.used_heap_size) / MB) };
}
/** What happened last, for the health check. */
let lastNote = "not started";

/** Changes whenever an action is added, removed, retired or edited. */
async function librarySignature(db: Database, orgId: string): Promise<string> {
  const [row] = (await db.execute(sql`select count(*)::text as n, coalesce(max(updated_at)::text, '') as latest from actions where org_id = ${orgId} and status = 'active'`)) as unknown as Array<{ n: string; latest: string }>;
  return `${row?.n ?? "0"}:${row?.latest ?? ""}`;
}

async function build(db: Database, orgId: string): Promise<LookupIndex<Slim>> {
  const builder = indexBuilder<Slim>((d) => ({ key: d.key, serviceSlug: d.serviceSlug, category: d.category ?? "", sideEffect: d.sideEffect ?? "", needsInput: d.needsInput ?? false }));
  let after: string | null = null;
  while (builder.size() < MAX_ACTIONS) {
    const page = await actionsForIndex(db, orgId, after, PAGE);
    for (const row of page) builder.add(row);
    if (heap().freeMb < FREE_MB_TO_STOP) throw new Error(`not enough memory to finish (${builder.size()} actions indexed, ${heap().freeMb} MB free)`);
    if (page.length < PAGE) break;
    after = page[page.length - 1]!.id;
    // Leave room for requests between pages: the database is small and the server has one thread.
    await pause(40);
  }
  return builder.finish();
}

/** The index for an organisation, or null while it is not built yet. Asking also keeps it up to date in the background. */
export function searchIndex(db: Database, orgId: string, log: Log = () => undefined): LookupIndex<Slim> | null {
  if (process.env.SEARCH_INDEX === "off") return null;
  let entry = entries.get(orgId);
  if (!entry) {
    if (entries.size >= MAX_ORGS) return null;
    entry = { index: null, signature: "", checkedAt: 0, working: null };
    entries.set(orgId, entry);
  }
  const e = entry;
  if (!e.working && Date.now() - e.checkedAt > CHECK_MS) {
    e.working = (async () => {
      const started = Date.now();
      const signature = await librarySignature(db, orgId);
      if (e.index && signature === e.signature) return;
      // Building takes roughly 0.6 KB of heap per action at its peak; ask for that plus a margin.
      const needMb = Math.max(FREE_MB_TO_START, Math.round((Number(signature.split(":")[0]) * 0.6) / 1024) + 40);
      if (heap().freeMb < needMb) throw new Error(`not enough free memory to build now (${heap().freeMb} MB free of ${heap().limitMb}, ${needMb} needed)`);
      lastNote = "building";
      const index = await build(db, orgId);
      e.index = index;
      e.signature = signature;
      log("search index built", { actions: index.docs.length, ms: Date.now() - started });
      lastNote = `built ${index.docs.length} actions in ${Math.round((Date.now() - started) / 1000)} s`;
    })()
      .then(() => {
        e.checkedAt = Date.now();
      })
      .catch((err: unknown) => {
        e.checkedAt = Date.now() - CHECK_MS + RETRY_MS;
        log("search index not built", { error: (err as Error).message });
        lastNote = `not built: ${(err as Error).message.slice(0, 160)}`;
      })
      .finally(() => {
        e.working = null;
      });
  }
  return e.index;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Search for actions. A worded search over usable actions is answered from the index; anything else
 * (browsing with no words, other statuses, a site given by id) goes to the database.
 */
export async function findActions(db: Database, orgId: string, req: ActionSearchRequest, log?: Log): Promise<Paginated<ActionDTO>> {
  const query = req.query.trim();
  const fits = query.length > 0 && (req.status === "active" || req.match === "any") && !(req.service && UUID.test(req.service));
  const index = fits ? searchIndex(db, orgId, log) : null;
  if (!index) return searchActions(db, orgId, req);
  const keep = req.service || req.category ? (d: Slim) => (!req.service || d.serviceSlug === req.service) && (!req.category || d.category === req.category) : undefined;
  const { items, total } = lookupWithTotal(index, query, req.offset + req.limit, keep);
  const found = await actionsByKeys(db, orgId, items.slice(req.offset).map((d) => d.key));
  // The index can be a few minutes behind: an action retired since then is dropped here.
  return { items: found.filter((a) => a.status === "active"), total, limit: req.limit, offset: req.offset };
}

/** How many actions each built index holds (for the status page and tests). */
export function searchIndexSizes(): number[] {
  return [...entries.values()].flatMap((e) => (e.index ? [e.index.docs.length] : []));
}

/** Whether search is being answered from memory, and how much room the server has (for the health check). */
export function searchIndexStatus(): { actions: number; note: string; heapUsedMb: number; heapLimitMb: number } {
  const h = heap();
  return { actions: searchIndexSizes().reduce((a, b) => a + b, 0), note: lastNote, heapUsedMb: h.usedMb, heapLimitMb: h.limitMb };
}
