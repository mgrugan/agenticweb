/**
 * Finds actions for a question from a list held in memory, with no database query. Words that are rare
 * in the library count for more, a match in the action's name or site counts for more than one in its
 * description, and hand-checked sites get a head start over bulk-added ones. Lookup time depends on how
 * many actions share the question's words, not on how large the library is.
 */
export type Listed = { key: string; name: string; description: string; serviceSlug: string; category?: string; sideEffect?: string; needsInput?: boolean };

/** What an index keeps per action: at least the key and site, plus whatever the caller chose to keep. */
export type Kept = Pick<Listed, "key" | "serviceSlug">;

export type LookupIndex<T extends Kept = Listed> = {
  docs: T[];
  titles: Map<string, Uint32Array>;
  bodies: Map<string, Uint32Array>;
  seenIn: Map<string, number>;
  byKey: Map<string, number>;
};

/** Lower-case words with a light plural trim, so "fees" finds "fee". */
export function terms(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => w.length > 1).map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}

/**
 * Builds an index a batch at a time, so a large library can be loaded in pages without holding every
 * description in memory: `keep` is what stays for each action after its words have been indexed.
 */
export function indexBuilder<T extends Kept>(keep: (doc: Listed) => T = (d) => d as unknown as T): { add: (doc: Listed) => void; finish: () => LookupIndex<T>; size: () => number } {
  // Each word's list of actions is a packed array that doubles when full: four bytes an entry while
  // building, instead of a plain array's eight or more, so building a large index stays small in memory.
  type Growing = { list: Uint32Array; n: number };
  const docs: T[] = [];
  const titles = new Map<string, Growing>();
  const bodies = new Map<string, Growing>();
  const seenIn = new Map<string, number>();
  const byKey = new Map<string, number>();
  const put = (map: Map<string, Growing>, term: string, i: number) => {
    let g = map.get(term);
    if (!g) {
      g = { list: new Uint32Array(2), n: 0 };
      map.set(term, g);
    } else if (g.n === g.list.length) {
      const bigger = new Uint32Array(g.list.length * 2);
      bigger.set(g.list);
      g.list = bigger;
    }
    g.list[g.n++] = i;
  };
  return {
    size: () => docs.length,
    add(d) {
      if (byKey.has(d.key)) return;
      const i = docs.length;
      docs.push(keep(d));
      byKey.set(d.key, i);
      const title = new Set(terms(`${d.name} ${d.key.replace(/[._]/g, " ")} ${d.serviceSlug.replace(/-/g, " ")}`));
      const body = new Set(terms(d.description));
      for (const t of title) {
        put(titles, t, i);
        seenIn.set(t, (seenIn.get(t) ?? 0) + 1);
      }
      for (const t of body) {
        if (title.has(t)) continue;
        put(bodies, t, i);
        seenIn.set(t, (seenIn.get(t) ?? 0) + 1);
      }
    },
    finish() {
      const trim = (map: Map<string, Growing>) => {
        const out = new Map<string, Uint32Array>();
        for (const [term, g] of map) {
          out.set(term, g.n === g.list.length ? g.list : g.list.slice(0, g.n));
          map.delete(term);
        }
        return out;
      };
      return { docs, titles: trim(titles), bodies: trim(bodies), seenIn, byKey };
    },
  };
}

export function buildIndex<T extends Listed>(docs: T[]): LookupIndex<T> {
  const b = indexBuilder<T>();
  for (const d of docs) b.add(d);
  return b.finish();
}

const bulk = (slug: string) => slug.startsWith("org-") || slug.startsWith("mcp-");

/**
 * The best matches for a question and how many actions matched at all. `keep` narrows the candidates.
 * Words found in a large share of the library say little, so when the question also has rarer words the
 * very common ones are left out; a search therefore never has to score most of the library.
 */
export function lookupWithTotal<T extends Kept>(index: LookupIndex<T>, query: string, limit = 6, keep?: (doc: T) => boolean): { items: T[]; total: number } {
  const asked = [...new Set(terms(query))];
  if (!asked.length || limit < 1) return { items: [], total: 0 };
  const n = Math.max(index.docs.length, 1);
  const seen = (term: string) => index.seenIn.get(term) ?? 0;
  const rare = asked.filter((t) => seen(t) > 0 && seen(t) <= n * 0.1);
  const wanted = rare.length ? asked.filter((t) => seen(t) <= n * 0.25) : asked;
  const weight = (term: string) => Math.log(1 + n / (1 + seen(term)));
  const total = wanted.reduce((s, t) => s + weight(t), 0) || 1;

  const scores = new Float32Array(index.docs.length);
  const touched: number[] = [];
  const bump = (list: Uint32Array | undefined, by: number) => {
    if (!list) return;
    for (let k = 0; k < list.length; k++) {
      const i = list[k]!;
      if (scores[i] === 0) touched.push(i);
      scores[i]! += by;
    }
  };
  for (const t of wanted) {
    const w = weight(t);
    bump(index.titles.get(t), w * 1.5);
    bump(index.bodies.get(t), w);
  }

  // Keep only the best `limit` while passing over the matches once.
  const best: Array<{ i: number; score: number }> = [];
  let matched = 0;
  for (const i of touched) {
    const doc = index.docs[i]!;
    if (keep && !keep(doc)) continue;
    matched += 1;
    const score = scores[i]! / total + (bulk(doc.serviceSlug) ? 0 : 0.25);
    if (best.length === limit && score < best[best.length - 1]!.score) continue;
    let at = best.length;
    while (at > 0 && (best[at - 1]!.score < score || (best[at - 1]!.score === score && index.docs[best[at - 1]!.i]!.key > doc.key))) at -= 1;
    if (at >= limit) continue;
    best.splice(at, 0, { i, score });
    if (best.length > limit) best.pop();
  }
  return { total: matched, items: best.map((x) => index.docs[x.i]!) };
}

export function lookup<T extends Kept>(index: LookupIndex<T>, query: string, limit = 6, keep?: (doc: T) => boolean): T[] {
  return lookupWithTotal(index, query, limit, keep).items;
}

const STOP = new Set(
  "a an and any are as at be by did do does each for give live reading readings one two three four from has have how i in is it its many much me my name now of on or reported right so tell than that the their there these this times to today was were what when where which who with you your latest current currently recommended".split(" "),
);

/** A question's content words, for the library lookup. */
export function keywords(question: string): string {
  const words = (question.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => w.length > 1 && !STOP.has(w));
  return [...new Set(words)].slice(0, 8).join(" ");
}

/** The lookups for a question: one per part when it clearly lists several things, otherwise one for the whole. */
export function clauses(question: string): string[] {
  const parts = question
    .split(/[,;:?]|\band\b/i)
    .map(keywords)
    .filter((k) => k.split(" ").length >= 3);
  return parts.length >= 3 ? parts.slice(0, 4) : [keywords(question)];
}
