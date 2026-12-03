"use client";

import { humanize } from "./lib";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:?\d{2})?)?$/;
const MONEY_KEYS = /(price|total|amount|cost|fare)/i;

function formatValue(key: string, v: unknown, currency?: string): string {
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (typeof v === "number") {
    if (MONEY_KEYS.test(key)) {
      try {
        return new Intl.NumberFormat(undefined, { style: "currency", currency: currency ?? "USD" }).format(v);
      } catch {
        return v.toFixed(2);
      }
    }
    return v.toLocaleString();
  }
  if (typeof v === "string") {
    if (ISO_DATE.test(v)) {
      const d = new Date(v);
      if (!Number.isNaN(d.getTime())) {
        return v.length <= 10
          ? d.toLocaleDateString(undefined, { dateStyle: "medium", timeZone: "UTC" })
          : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
      }
    }
    return /^[a-z]+(_[a-z]+)+$/.test(v) || (/(status|state)$/i.test(key) && /^[a-z]+$/.test(v)) ? humanize(v) : v;
  }
  return String(v);
}

const isPlain = (v: unknown) => v === null || typeof v !== "object";

/** Renders any JSON result as plain, readable content: labels instead of keys, no brackets. */
export function Readable({ value, depth = 0 }: { value: unknown; depth?: number }) {
  if (isPlain(value)) return <p>{formatValue("", value)}</p>;

  if (Array.isArray(value)) {
    if (value.length === 0) return <p className="c-muted">Nothing found.</p>;
    if (value.every(isPlain)) return <p>{value.map((v) => formatValue("", v)).join(", ")}</p>;
    return (
      <div className="c-cards">
        {value.slice(0, 25).map((item, i) => (
          <div className="c-card" key={i}>
            <Readable value={item} depth={depth + 1} />
          </div>
        ))}
        {value.length > 25 ? <p className="c-muted">and {value.length - 25} more</p> : null}
      </div>
    );
  }

  const obj = value as Record<string, unknown>;
  const currency = typeof obj.currency === "string" ? obj.currency : undefined;
  const entries = Object.entries(obj).filter(([k]) => k !== "currency" || !Object.keys(obj).some((x) => MONEY_KEYS.test(x)));
  const simple = entries.filter(([, v]) => isPlain(v) || (Array.isArray(v) && v.every(isPlain)));
  const nested = entries.filter((e) => !simple.includes(e));

  return (
    <>
      {simple.length > 0 ? (
        <dl className="c-dl">
          {simple.map(([k, v]) => (
            <div key={k}>
              <dt>{humanize(k)}</dt>
              <dd>{Array.isArray(v) ? v.map((x) => formatValue(k, x)).join(", ") || "—" : formatValue(k, v, currency)}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {nested.map(([k, v]) => (
        <section key={k} className="c-nested">
          <h4>{humanize(k)}</h4>
          <Readable value={v} depth={depth + 1} />
        </section>
      ))}
    </>
  );
}
