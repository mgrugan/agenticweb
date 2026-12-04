"use client";

import { useEffect, useRef, useState } from "react";
import type { ComparisonRow, PublicStats } from "@/lib/server/stats";

/** Live public stats, refreshed every 30 seconds while the page is open. */
export function useStats(): { stats: PublicStats | null; error: boolean } {
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/public/stats", { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<PublicStats>) : Promise.reject(new Error(String(r.status)))))
        .then(
          (s) => alive && (setStats(s), setError(false)),
          () => alive && setError(true),
        );
    void load();
    const t = setInterval(load, 30_000);
    return () => {
      alive = false;
      clearInterval(t);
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

export function LiveTally({ stats }: { stats: PublicStats | null }) {
  const sites = useCountUp(stats?.siteCount ?? null);
  const actions = useCountUp(stats?.actionCount ?? null);
  return (
    <div className="c-tally" aria-live="polite">
      <div>
        <span className="c-tally-num">{stats ? sites.toLocaleString() : "–"}</span>
        <span className="c-tally-label">websites usable right now</span>
      </div>
      <div>
        <span className="c-tally-num">{stats ? actions.toLocaleString() : "–"}</span>
        <span className="c-tally-label">tested actions on them</span>
      </div>
      <p className="c-tally-live">
        <span className="c-dot" aria-hidden /> Live. Updates as our agent learns new sites.
      </p>
    </div>
  );
}

/** Each provider's own brand colour; Nexa keeps the site's blue → violet. */
const BRAND: Record<string, string> = {
  OpenAI: "#10a37f",
  Anthropic: "#d97757",
  Google: "#4285f4",
  xAI: "#d4d4d8",
  Mistral: "#fa520f",
  DeepSeek: "#4d6bfe",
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

/** One horizontal bar chart for one measure (cost or time). Single axis, starts at zero. Bars grow in when first seen. */
function BarChart({ title, stats, measure }: { title: string; stats: PublicStats; measure: "cost" | "time" }) {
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
  const max = Math.max(...rows.map(value));
  return (
    <figure ref={ref} className={`c-chart ${seen ? "seen" : ""} ${hover ? "hovering" : ""}`}>
      <figcaption className="c-chart-title">{title}</figcaption>
      <div className="c-chart-plot" role="list">
        {rows.map((r, i) => {
          const v = value(r);
          const pct = (v / max) * 100;
          const active = hover === r.id;
          const color = r.kind === "engine" ? undefined : BRAND[r.provider] ?? "#ffffff";
          return (
            <div
              key={r.id}
              role="listitem"
              className={`c-bar-row ${r.kind} ${active ? "active" : ""}`}
              style={{ "--bar": color, "--i": i } as React.CSSProperties}
              onMouseEnter={() => setHover(r.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(r.id)}
              onBlur={() => setHover(null)}
              tabIndex={0}
              aria-label={`${r.label} (${r.provider}): ${format(v)}`}
            >
              <span className="c-bar-label">
                <span className="c-bar-name">{r.label}</span>
                {r.kind === "frontier" ? <span className="c-bar-provider">{r.provider}</span> : null}
              </span>
              <span className="c-bar-track">
                <span className={`c-bar-fill ${r.kind}`} style={{ width: seen ? `max(3px, ${pct}%)` : "0%" }} />
                <span className="c-bar-value">{format(v)}</span>
              </span>
              {active ? (
                <span className="c-tip" role="tooltip">
                  <b>
                    <i aria-hidden />
                    {r.label}
                    {r.kind === "frontier" ? ` · ${r.provider}` : ""}
                  </b>
                  <Working r={r} stats={stats} measure={measure} />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </figure>
  );
}

function Legend() {
  return (
    <div className="c-legend" aria-hidden>
      <span>
        <i className="engine" /> Nexa (measured)
      </span>
      <span>
        <i className="frontier" /> Frontier AI model doing the task itself (estimated, in each provider&rsquo;s colour)
      </span>
    </div>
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
      <Legend />
      <div className="c-charts">
        <BarChart title="Cost per task" stats={stats} measure="cost" />
        <BarChart title="Time per task" stats={stats} measure="time" />
      </div>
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
        <b>Nexa.</b>{" "}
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
        that rate, every 1,000 tasks run through Nexa save about {fmtUsd(s.savedPer1000TasksUsd)}.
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
