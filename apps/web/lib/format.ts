export const EM_DASH = "—";

function isNum(v: number | null | undefined): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

/** USD with adaptive precision: $1,234 · $12.40 · $0.0213 · $0.000213 */
export function formatUsd(v: number | null | undefined, opts: { compact?: boolean } = {}): string {
  if (!isNum(v)) return EM_DASH;
  if (v === 0) return "$0.00";
  const abs = Math.abs(v);
  if (opts.compact && abs >= 10_000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(v);
  }
  if (abs >= 1000) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);
  }
  if (abs >= 1) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(v);
  }
  // Sub-dollar: keep ~3 significant digits.
  const digits = Math.min(8, Math.max(2, Math.ceil(-Math.log10(abs)) + 2));
  const sign = v < 0 ? "-" : "";
  let fixed = abs.toFixed(digits);
  if (fixed.includes(".")) fixed = fixed.replace(/0+$/, "").replace(/\.$/, ".00");
  const [, dec = ""] = fixed.split(".");
  if (dec.length < 2) fixed = abs.toFixed(2);
  return `${sign}$${fixed}`;
}

/** Ratio (0..1) to a percentage string. */
export function formatPercent(v: number | null | undefined, digits = 1): string {
  if (!isNum(v)) return EM_DASH;
  return `${(v * 100).toFixed(digits)}%`;
}

export function formatNumber(v: number | null | undefined, opts: { compact?: boolean; digits?: number } = {}): string {
  if (!isNum(v)) return EM_DASH;
  if (opts.compact && Math.abs(v) >= 10_000) {
    return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v);
  }
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: opts.digits ?? 2 }).format(v);
}

export function formatDuration(ms: number | null | undefined): string {
  if (!isNum(ms)) return EM_DASH;
  if (ms < 1) return `${ms.toFixed(2)}ms`;
  if (ms < 1000) return `${Math.round(ms)}ms`;
  const s = ms / 1000;
  if (s < 60) return `${s.toFixed(s < 10 ? 2 : 1)}s`;
  const m = Math.floor(s / 60);
  const rs = Math.round(s % 60);
  if (m < 60) return `${m}m ${rs}s`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export function formatRelativeTime(iso: string | null | undefined, now: number = Date.now()): string {
  if (!iso) return EM_DASH;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return EM_DASH;
  const diff = Math.round((now - t) / 1000);
  const abs = Math.abs(diff);
  const suffix = diff >= 0 ? "ago" : "from now";
  if (abs < 5) return "just now";
  if (abs < 60) return `${abs}s ${suffix}`;
  if (abs < 3600) return `${Math.floor(abs / 60)}m ${suffix}`;
  if (abs < 86_400) return `${Math.floor(abs / 3600)}h ${suffix}`;
  if (abs < 86_400 * 30) return `${Math.floor(abs / 86_400)}d ${suffix}`;
  return formatDate(iso);
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return EM_DASH;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return EM_DASH;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return EM_DASH;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return EM_DASH;
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function formatTime(iso: string | null | undefined): string {
  if (!iso) return EM_DASH;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return EM_DASH;
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
}

/** Short axis label for a timeseries bucket (ISO date or datetime). */
export function formatBucket(bucket: string | number): string {
  const s = String(bucket);
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return s;
  const hasTime = /T\d{2}:\d{2}/.test(s) && !/T00:00(:00)?(\.0+)?Z?$/.test(s);
  if (hasTime) return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatTokens(v: number | null | undefined): string {
  return formatNumber(v, { compact: true, digits: 0 });
}

/** Wilson interval as "[lo–hi%]". */
export function formatInterval(lo: number | null | undefined, hi: number | null | undefined): string {
  if (!isNum(lo) || !isNum(hi)) return EM_DASH;
  return `[${(lo * 100).toFixed(0)}–${(hi * 100).toFixed(0)}%]`;
}

export function shortId(id: string | null | undefined, len = 8): string {
  if (!id) return EM_DASH;
  return id.length > len ? id.slice(0, len) : id;
}

export function shortHash(hash: string | null | undefined): string {
  if (!hash) return EM_DASH;
  const h = hash.replace(/^sha256:/, "");
  return h.length > 12 ? `${h.slice(0, 12)}…` : h;
}

export function humanize(s: string): string {
  return s.replace(/[_-]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}
