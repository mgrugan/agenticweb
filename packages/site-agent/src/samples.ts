import type { ApiOp, ApiParam } from "./spec.js";

/**
 * Chooses test values for an operation's inputs, in order of trust:
 * the site's own example → its default → the first allowed value → a safe heuristic by name.
 * Returns null when a required input can't be filled sensibly (e.g. an unknown record ID):
 * the agent then skips that operation rather than guessing.
 */
const today = () => new Date().toISOString().slice(0, 10);

const BY_NAME: Array<[RegExp, (p: ApiParam) => unknown]> = [
  [/^(q|query|search|term|keywords?|text|s|phrase|title|name|word)$/i, () => "music"],
  [/^(lat|latitude)$/i, () => 51.5072],
  [/^(lon|lng|long|longitude)$/i, () => -0.1276],
  [/^(city|town|place|location|address)$/i, () => "London"],
  [/^(country|country_?code|cc)$/i, (p) => (p.description?.match(/alpha-?3|3[- ]letter/i) ? "GBR" : "GB")],
  [/^(lang|language|locale|hl)$/i, () => "en"],
  [/^(date|day|start_?date|from_?date|start)$/i, () => today()],
  [/^(year)$/i, () => 2024],
  [/^(month)$/i, () => 6],
  [/^(limit|per_?page|page_?size|count|size|max|max_?results|rows|num|n|results|amount)$/i, () => 5],
  [/^(page|page_?number)$/i, () => 1],
  [/^(offset|skip|start_?index)$/i, () => 0],
  [/^(format|output|fmt)$/i, (p) => (p.enum?.includes("json") ? "json" : undefined)],
  [/^(currency|base|from)$/i, () => "USD"],
  [/^(to|symbols?|target)$/i, () => "EUR"],
  [/^(zip|postcode|postal_?code)$/i, () => "10001"],
];

function cast(p: ApiParam, v: unknown): unknown {
  if (v === undefined || v === null) return undefined;
  if (p.type === "integer") return Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : undefined;
  if (p.type === "number") return Number.isFinite(Number(v)) ? Number(v) : undefined;
  if (p.type === "boolean") return v === true || v === "true";
  if (p.type === "array") return Array.isArray(v) ? v.join(",") : String(v);
  return String(v);
}

export function sampleFor(p: ApiParam): unknown {
  if (p.example !== undefined) return cast(p, p.example);
  if (p.default !== undefined) return cast(p, p.default);
  if (p.enum?.length) return cast(p, p.enum.includes("json") ? "json" : p.enum[0]);
  if (p.in === "path" && /id$|_id$|^id$|uuid|slug|key$/i.test(p.name)) return undefined; // unknown record: don't guess
  for (const [re, fn] of BY_NAME) {
    if (re.test(p.name)) {
      const v = cast(p, fn(p));
      if (v !== undefined) {
        if (typeof v === "number" && p.maximum !== undefined && v > p.maximum) return p.maximum;
        if (typeof v === "number" && p.minimum !== undefined && v < p.minimum) return p.minimum;
        return v;
      }
    }
  }
  if (p.type === "boolean") return false;
  return undefined;
}

/** Inputs for a test call: all required inputs plus small-page hints (limit=5) to keep responses light. */
export function sampleInputs(op: ApiOp): Record<string, unknown> | null {
  const inputs: Record<string, unknown> = {};
  for (const p of op.params) {
    const v = sampleFor(p);
    if (p.required) {
      if (v === undefined || v === "") return null;
      inputs[p.name] = v;
    } else if (/^(limit|per_?page|page_?size|max_?results|rows|count)$/i.test(p.name) && v !== undefined) {
      inputs[p.name] = v;
    }
  }
  return inputs;
}

export function buildUrl(baseUrl: string, op: ApiOp, inputs: Record<string, unknown>): string {
  let path = op.path;
  const qs = new URLSearchParams();
  for (const p of op.params) {
    const v = inputs[p.name];
    if (v === undefined) continue;
    if (p.in === "path") path = path.replace(`{${p.name}}`, encodeURIComponent(String(v)));
    else qs.set(p.name, String(v));
  }
  const q = qs.toString();
  return `${baseUrl}${path}${q ? `?${q}` : ""}`;
}
