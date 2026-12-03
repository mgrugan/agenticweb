import type { TimeseriesPoint } from "@iae/shared-types";

export interface SeriesDef {
  key: string;
  label: string;
  color: string;
}

export const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-5)",
  "var(--chart-6)",
  "var(--chart-3)",
  "var(--chart-4)",
] as const;

/** Semantic color by series name so "failed" is always red, "success" always green, etc. */
export function colorForKey(key: string, index: number): string {
  const k = key.toLowerCase();
  if (/fail|error|reject/.test(k)) return "var(--chart-3)";
  if (/unknown|pending/.test(k)) return "var(--chart-5)";
  if (/approval/.test(k)) return "var(--chart-1)";
  if (/success|verified|useful|completed/.test(k)) return "var(--chart-2)";
  return CHART_COLORS[index % CHART_COLORS.length] ?? "var(--chart-1)";
}

export function labelForKey(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\bUsd\b/i, "(USD)")
    .replace(/^\w/, (c) => c.toUpperCase());
}

/** Infer numeric series keys present in a timeseries (everything but the bucket). */
export function inferSeries(points: TimeseriesPoint[] | undefined, exclude: string[] = []): SeriesDef[] {
  if (!points || points.length === 0) return [];
  const keys = new Set<string>();
  for (const p of points) {
    for (const [k, v] of Object.entries(p)) {
      if (k === "bucket" || exclude.includes(k)) continue;
      if (typeof v === "number" || v === null) keys.add(k);
    }
  }
  return Array.from(keys).map((key, i) => ({ key, label: labelForKey(key), color: colorForKey(key, i) }));
}

/** Find the Wilson band keys (lower/upper) in a success-rate series, if any. */
export function findBandKeys(points: TimeseriesPoint[] | undefined): { value: string | null; lower: string | null; upper: string | null } {
  const series = inferSeries(points).map((s) => s.key);
  const lower = series.find((k) => /lower|lo\b|wilsonlow/i.test(k)) ?? null;
  const upper = series.find((k) => /upper|hi\b|wilsonup/i.test(k)) ?? null;
  const value = series.find((k) => k !== lower && k !== upper && !/count|total|n$|samples/i.test(k)) ?? null;
  return { value, lower, upper };
}

export function hasData(points: unknown[] | undefined | null): boolean {
  return Array.isArray(points) && points.length > 0;
}
