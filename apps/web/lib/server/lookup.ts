/**
 * Finds actions for a question from the library listing the site already keeps in memory, with no
 * database query. Words that are rare in the library count for more, a match in the action's name or
 * site counts for more than one in its description, and hand-checked sites get a head start over
 * bulk-added ones.
 */
export type Listed = { key: string; name: string; description: string; serviceSlug: string; sideEffect?: string; needsInput?: boolean };

type Index = { docs: Listed[]; titles: Map<string, number[]>; bodies: Map<string, number[]>; weight: (term: string) => number };

/** Lower-case words with a light plural trim, so "fees" finds "fee". */
export function terms(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => w.length > 1).map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}

export function buildIndex(docs: Listed[]): Index {
  const titles = new Map<string, number[]>();
  const bodies = new Map<string, number[]>();
  const seenIn = new Map<string, number>();
  const add = (map: Map<string, number[]>, term: string, i: number) => {
    const list = map.get(term);
    if (list) list.push(i);
    else map.set(term, [i]);
  };
  docs.forEach((d, i) => {
    const title = new Set(terms(`${d.name} ${d.key.replace(/[._]/g, " ")} ${d.serviceSlug.replace(/-/g, " ")}`));
    const body = new Set(terms(d.description));
    for (const t of title) add(titles, t, i);
    for (const t of body) if (!title.has(t)) add(bodies, t, i);
    for (const t of new Set([...title, ...body])) seenIn.set(t, (seenIn.get(t) ?? 0) + 1);
  });
  const n = Math.max(docs.length, 1);
  return { docs, titles, bodies, weight: (term) => Math.log(1 + n / (1 + (seenIn.get(term) ?? 0))) };
}

const bulk = (slug: string) => slug.startsWith("org-") || slug.startsWith("mcp-");

export function lookup(index: Index, query: string, limit = 6): Listed[] {
  const wanted = [...new Set(terms(query))];
  if (!wanted.length) return [];
  const scores = new Map<number, number>();
  const total = wanted.reduce((s, t) => s + index.weight(t), 0);
  for (const t of wanted) {
    const w = index.weight(t);
    for (const i of index.titles.get(t) ?? []) scores.set(i, (scores.get(i) ?? 0) + w * 1.5);
    for (const i of index.bodies.get(t) ?? []) scores.set(i, (scores.get(i) ?? 0) + w);
  }
  return [...scores]
    .map(([i, s]) => ({ doc: index.docs[i]!, score: s / total + (bulk(index.docs[i]!.serviceSlug) ? 0 : 0.25) }))
    .sort((a, b) => b.score - a.score || a.doc.key.localeCompare(b.doc.key))
    .slice(0, limit)
    .map((x) => x.doc);
}
