"use client";

import { useEffect, useRef, useState } from "react";
import { TesseractMark } from "@/components/nexa/logo";
import type { ComparisonRow, PublicStats } from "@/lib/server/stats";

/** Public stats: a daily snapshot, fetched once per page view (no live polling). */
export function useStats(): { stats: PublicStats | null; error: boolean } {
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/public/stats")
        .then((r) => (r.ok ? (r.json() as Promise<PublicStats>) : Promise.reject(new Error(String(r.status)))))
        .then(
          (s) => alive && (setStats(s), setError(false)),
          () => alive && setError(true),
        );
    void load();
    return () => {
      alive = false;
    };
  }, []);
  return { stats, error };
}

/** Counts up to the target the first time, then eases to each new value. */
function useCountUp(target: number | null, ms = 900): number {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (target === null) return;
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      const v = Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3)));
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return shown;
}

export const fmtUsd = (v: number) => (v === 0 ? "$0" : v >= 1 ? `$${v.toFixed(2)}` : v >= 0.01 ? `$${v.toFixed(3)}` : `$${v.toPrecision(2)}`);
export const fmtSec = (v: number) => (v === 0 ? "0" : v >= 10 ? `${Math.round(v)} s` : v >= 1 ? `${v.toFixed(1)} s` : `${Math.round(v * 1000)} ms`);
const fmtX = (v: number) => (v >= 100 ? Math.round(v).toLocaleString() : v.toFixed(1));

/** "Updated hourly · 4 Dec, 16:00 UTC" from the snapshot's timestamp. */
export function asOfLabel(stats: PublicStats | null): string {
  if (!stats) return "Updated hourly";
  const d = new Date(stats.generatedAt);
  return `Updated hourly · ${d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}, ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" })} UTC`;
}

export function LiveTally({ stats }: { stats: PublicStats | null }) {
  const sites = useCountUp(stats?.siteCount ?? null);
  const actions = useCountUp(stats?.actionCount ?? null);
  return (
    <div className="c-tally" aria-live="polite">
      <div>
        <span className="c-tally-num">{stats ? sites.toLocaleString() : "–"}</span>
        <span className="c-tally-label">websites usable</span>
      </div>
      <div>
        <span className="c-tally-num">{stats ? actions.toLocaleString() : "–"}</span>
        <span className="c-tally-label">tested actions on them</span>
      </div>
      <p className="c-tally-live">
        {asOfLabel(stats)}
      </p>
    </div>
  );
}

/** Each provider's own brand colour; Tesseract keeps the site's blue → violet. */
export const BRAND: Record<string, string> = {
  OpenAI: "#10a37f",
  Anthropic: "#d97757",
  Google: "#4285f4",
  xAI: "#d4d4d8",
  Mistral: "#fa520f",
  DeepSeek: "#4d6bfe",
};
/** Provider logos (public/brand/models), shown inside the round badge on each bar. */
export const LOGO: Record<string, string> = {
  OpenAI: "/brand/models/openai.webp",
  Anthropic: "/brand/models/anthropic.webp",
  Google: "/brand/models/google.webp",
  xAI: "/brand/models/xai.webp",
  Mistral: "/brand/models/mistral.webp",
  DeepSeek: "/brand/models/deepseek.webp",
};
const k = (n: number) => (n >= 1000 ? `${(n / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })}k` : String(n));

/** The working behind one bar, shown on hover. */
function Working({ r, stats, measure }: { r: ComparisonRow; stats: PublicStats; measure: "cost" | "time" }) {
  const f = stats.frontier;
  const ex = stats.executions;
  if (r.kind === "engine") {
    const avg = measure === "cost" ? fmtUsd(ex.avgCostUsd) : fmtSec(ex.avgSeconds);
    return ex.source === "measured" ? (
      <>
        <span>Average of the last {ex.measured} verified tasks</span>
        <span>No model tokens: the action is called directly</span>
        <span className="c-tip-sum">= {avg} per task</span>
      </>
    ) : (
      <>
        <span>Standard compute charge per task</span>
        <span>No model tokens: the action is called directly</span>
        <span className="c-tip-sum">= {avg} per task</span>
      </>
    );
  }
  if (measure === "time")
    return (
      <>
        <span>Read the page, reason, click: {f.stepsPerTask} steps</span>
        <span>
          {f.stepsPerTask} steps × {f.secondsPerStep} s per step
        </span>
        <span className="c-tip-sum">= {fmtSec(r.seconds)} per task</span>
      </>
    );
  const tin = f.stepsPerTask * f.inputTokensPerStep;
  const tout = f.stepsPerTask * f.outputTokensPerStep;
  const p = r.price!;
  const cin = (tin * p.input) / 1_000_000;
  const cout = (tout * p.output) / 1_000_000;
  return (
    <>
      <span>
        {f.stepsPerTask} steps × ({k(f.inputTokensPerStep)} in + {k(f.outputTokensPerStep)} out) tokens
      </span>
      <span>
        {k(tin)} × ${p.input}/M + {k(tout)} × ${p.output}/M
      </span>
      <span>
        {fmtUsd(cin)} + {fmtUsd(cout)}
      </span>
      <span className="c-tip-sum">= {fmtUsd(r.costUsd)} per task</span>
    </>
  );
}

/**
 * Per-task comparison, one measure at a time (cost or time) with a toggle.
 * Each row: provider badge, a thin bar in the provider's colour ending in a dot, and the value.
 * The dotted line is the average frontier model; the part of any bar past it is hatched.
 * Bars grow in when first seen; hovering a row shows how its number was worked out.
 */
function CompareChart({ stats }: { stats: PublicStats }) {
  const [measure, setMeasure] = useState<"cost" | "time">("cost");
  const rows = stats.comparison;
  const value = (r: ComparisonRow) => (measure === "cost" ? r.costUsd : r.seconds);
  const format = measure === "cost" ? fmtUsd : fmtSec;
  const [hover, setHover] = useState<string | null>(null);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const frontier = rows.filter((r) => r.kind === "frontier");
  const avg = frontier.reduce((t, r) => t + value(r), 0) / Math.max(1, frontier.length);
  const engine = rows.find((r) => r.kind === "engine");
  const top = Math.max(...rows.map(value)) * 1.06;
  const avgPct = (avg / top) * 100;
  const priciest = [...frontier].sort((x, y) => value(y) - value(x))[0];
  const times = engine && value(engine) > 0 ? avg / value(engine) : 0;

  return (
    <figure ref={ref} className={`cc ${seen ? "seen" : ""} ${hover ? "hovering" : ""}`} style={{ "--avg": `${avgPct}%` } as React.CSSProperties}>
      <header className="cc-head">
        <span className="cc-icon" aria-hidden>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 18h16M7 14v4M12 9v9M17 5v13" />
          </svg>
        </span>
        <span className="cc-titles">
          <figcaption className="cc-title">{measure === "cost" ? "Cost per task" : "Time per task"}</figcaption>
          <span className="cc-sub">
            Tesseract {engine ? format(value(engine)) : "–"} · average frontier model {format(avg)}
          </span>
        </span>
        <span className="cc-toggle" role="tablist" aria-label="Measure">
          {(["cost", "time"] as const).map((m) => (
            <button key={m} type="button" role="tab" aria-selected={measure === m} className={measure === m ? "on" : ""} onClick={() => setMeasure(m)}>
              {m === "cost" ? "Cost" : "Time"}
            </button>
          ))}
        </span>
      </header>

      <div className="cc-body">
        <div className="cc-legend" aria-hidden>
          <span>
            <i className="sw-nexa" /> Tesseract, measured
          </span>
          <span>
            <i className="sw-model" /> Frontier model, estimated
          </span>
          <span>
            <i className="sw-avg" /> Average
          </span>
          <span>
            <i className="sw-over" /> Above average
          </span>
        </div>

        <div className="cc-rows" role="list">
          {rows.map((r, i) => {
            const v = value(r);
            const pct = Math.max(0.6, (v / top) * 100);
            const base = Math.min(pct, avgPct);
            const over = Math.max(0, pct - avgPct);
            const active = hover === r.id;
            const color = r.kind === "engine" ? "#ffffff" : BRAND[r.provider] ?? "#ffffff";
            const ratio = avg > 0 ? Math.round((v / avg) * 100) : 0;
            return (
              <div
                key={`${measure}-${r.id}`}
                role="listitem"
                className={`cc-row ${r.kind} ${active ? "active" : ""}`}
                style={{ "--bar": color, "--i": i } as React.CSSProperties}
                onMouseEnter={() => setHover(r.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(r.id)}
                onBlur={() => setHover(null)}
                tabIndex={0}
                aria-label={`${r.label} (${r.provider}): ${format(v)}, ${ratio}% of the average`}
              >
                <span className={`cc-badge ${r.kind !== "engine" && LOGO[r.provider] ? "logo" : ""}`} aria-hidden>
                  {r.kind === "engine" ? <TesseractMark size={16} weight={1.4} className="cc-mark" /> : LOGO[r.provider] ? <img src={LOGO[r.provider]} alt="" width={24} height={24} loading="lazy" decoding="async" /> : r.provider.slice(0, 1)}
                </span>
                <span className="cc-name">
                  {r.label}
                  {r.kind === "frontier" ? <small>{r.provider}</small> : null}
                </span>
                <span className="cc-track">
                  <span className="cc-fill" style={{ width: seen ? `${base}%` : "0%" }} />
                  {over > 0 ? <span className="cc-over" style={{ width: seen ? `${over}%` : "0%" }} /> : null}
                  <span className="cc-dot" style={{ left: seen ? `${pct}%` : "0%" }} />
                </span>
                <span className={`cc-val ${r.kind === "frontier" && v > avg ? "hot" : ""}`}>{format(v)}</span>
                {active ? (
                  <span className="c-tip" role="tooltip">
                    <b>
                      <i aria-hidden />
                      {r.label}
                      {r.kind === "frontier" ? ` · ${r.provider}` : ""}
                    </b>
                    <Working r={r} stats={stats} measure={measure} />
                    <span>{ratio}% of the average frontier model</span>
                  </span>
                ) : null}
              </div>
            );
          })}
          <div className="cc-axis" aria-hidden>
            <span />
            <span />
            <span className="cc-axis-track">
              <span className="cc-axis-0">0</span>
              <span className="cc-axis-avg">Average</span>
              {avgPct < 82 ? <span className="cc-axis-max">{format(top)}</span> : null}
            </span>
            <span />
          </div>
        </div>

        <p className="cc-note">
          <span aria-hidden>✦</span> Tesseract is <b>{fmtX(times)}× {measure === "cost" ? "cheaper" : "faster"}</b> than the average frontier model
          {priciest ? (
            <>
              . <b style={{ color: BRAND[priciest.provider] }}>{priciest.label}</b> {measure === "cost" ? "costs" : "takes"} the most at {format(value(priciest))}.
            </>
          ) : (
            "."
          )}
        </p>
      </div>
    </figure>
  );
}

export function SavingsTiles({ stats }: { stats: PublicStats }) {
  const s = stats.savings;
  return (
    <div className="c-tiles">
      <div className="c-tile">
        <span className="c-tile-num">{fmtX(s.timesCheaper)}×</span>
        <span className="c-tile-label">cheaper per task than the average frontier model</span>
      </div>
      <div className="c-tile">
        <span className="c-tile-num">{s.percentLess.toFixed(2)}%</span>
        <span className="c-tile-label">less compute spent</span>
      </div>
      <div className="c-tile">
        <span className="c-tile-num">{fmtX(s.timesFaster)}×</span>
        <span className="c-tile-label">faster on average</span>
      </div>
    </div>
  );
}

/** Tiles + both charts. Used on the landing page and the documentation page. */
export function SavingsCharts({ stats }: { stats: PublicStats }) {
  const s = stats.savings;
  return (
    <>
      <SavingsTiles stats={stats} />
      <p className="c-muted c-small" style={{ marginTop: 10 }}>
        Even against the cheapest model here ({s.cheapest.label}), a task costs {fmtX(s.cheapest.timesCheaper)}× less. Against the most expensive (
        {s.priciest.label}), {fmtX(s.priciest.timesCheaper)}× less.
      </p>
      <CompareChart stats={stats} />
    </>
  );
}

/** The full method: assumptions, per-model prices with sources, and the numbers as a table. */
export function Methodology({ stats }: { stats: PublicStats }) {
  const f = stats.frontier;
  const s = stats.savings;
  const rows = stats.comparison;
  return (
    <>
      <p>
        <b>Tesseract.</b>{" "}
        {stats.executions.source === "measured"
          ? `Averaged from the last ${stats.executions.measured} verified tasks on the live system: ${fmtUsd(stats.executions.avgCostUsd)} and ${fmtSec(stats.executions.avgSeconds)} per task.`
          : `Our standard compute charge (${fmtUsd(stats.executions.avgCostUsd)} per task) until enough real tasks have run to measure.`}{" "}
        No AI model runs at task time, so no model tokens are used.
      </p>
      <p>
        <b>Frontier models (estimate).</b> A frontier model doing a website task itself works in a loop: read the page, reason, click, read the result. For a
        short task we assume about {f.stepsPerTask} steps. Each step reads about {(f.inputTokensPerStep / 1000).toFixed(0)}k tokens (instructions, the page and
        what it has done so far) and writes about {f.outputTokensPerStep} tokens (reasoning and the next action), at roughly {f.secondsPerStep} seconds a step.
        That is {((f.stepsPerTask * (f.inputTokensPerStep + f.outputTokensPerStep)) / 1000).toFixed(0)}k tokens and about {f.stepsPerTask * f.secondsPerStep}{" "}
        seconds per task, priced at each provider&rsquo;s standard per-token list price ({stats.pricesAsOf}). Discounts (batch, caching) and long-context
        surcharges are not included; they move the frontier figures by roughly half in either direction, which does not change the conclusion.
      </p>
      <p>
        <b>Averages.</b> &ldquo;Average frontier model&rdquo; is the mean cost of the {rows.length - 1} models below: {fmtUsd(s.avgFrontierCostUsd)} per task. At
        that rate, every 1,000 tasks run through Tesseract save about {fmtUsd(s.savedPer1000TasksUsd)}.
      </p>
      <div className="c-table-wrap">
        <table className="c-table">
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col">Price per 1M tokens (in / out)</th>
              <th scope="col">Cost per task</th>
              <th scope="col">Time per task</th>
              <th scope="col">Model tokens</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <th scope="row">
                  {r.label}
                  {r.kind === "frontier" ? <span className="c-muted"> · {r.provider}</span> : null}
                </th>
                <td>
                  {r.price ? (
                    <a href={r.price.source} target="_blank" rel="noreferrer noopener" className="c-link">
                      ${r.price.input} / ${r.price.output}
                    </a>
                  ) : (
                    "none"
                  )}
                </td>
                <td>{fmtUsd(r.costUsd)}</td>
                <td>{fmtSec(r.seconds)}</td>
                <td>{r.tokens ? r.tokens.toLocaleString() : "0"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="c-muted c-small">Prices link to their source. Provider prices change often; we review this table regularly.</p>
    </>
  );
}
