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

/** One horizontal bar chart for one measure (cost or time). Single axis, starts at zero. */
function BarChart({ title, rows, value, format }: { title: string; rows: ComparisonRow[]; value: (r: ComparisonRow) => number; format: (v: number) => string }) {
  const [hover, setHover] = useState<string | null>(null);
  const max = Math.max(...rows.map(value));
  const ticks = [0, 0.5, 1].map((f) => f * max);
  return (
    <figure className="c-chart">
      <figcaption className="c-chart-title">{title}</figcaption>
      <div className="c-chart-plot" role="list">
        <div className="c-chart-grid" aria-hidden>
          {ticks.map((t, i) => (
            <span key={i} style={{ left: `${(t / max) * 100}%` }} />
          ))}
        </div>
        {rows.map((r) => {
          const v = value(r);
          const pct = (v / max) * 100;
          const active = hover === r.id;
          return (
            <div
              key={r.id}
              role="listitem"
              className={`c-bar-row ${active ? "active" : ""}`}
              onMouseEnter={() => setHover(r.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(r.id)}
              onBlur={() => setHover(null)}
              tabIndex={0}
              aria-label={`${r.label}: ${format(v)}`}
            >
              <span className="c-bar-label">{r.label}</span>
              <span className="c-bar-track">
                <span className={`c-bar-fill ${r.kind}`} style={{ width: `max(3px, ${pct}%)` }} />
                <span className="c-bar-value">{format(v)}</span>
              </span>
              {active ? (
                <span className="c-tip" role="tooltip">
                  <b>{r.label}</b>
                  <span>
                    {format(v)} per task · {r.tokens ? `${Math.round(r.tokens / 1000)}k model tokens` : "no model tokens"}
                  </span>
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="c-chart-axis" aria-hidden>
        {ticks.map((t, i) => (
          <span key={i} style={{ left: `${(t / max) * 100}%` }}>
            {format(t)}
          </span>
        ))}
      </div>
    </figure>
  );
}

export function SavingsSection({ stats }: { stats: PublicStats | null }) {
  if (!stats) return null;
  const s = stats.savings;
  const f = stats.frontier;
  const rows = stats.comparison;
  return (
    <section id="savings" className="c-savings">
      <h2 className="c-h2">Why it&rsquo;s cheaper than asking an AI to do it</h2>
      <p className="c-muted">
        A frontier AI model doing a website task itself has to read each page, think and click, step after step. We learn each site once, then run the tested
        action directly, with no AI model involved.
      </p>

      <div className="c-tiles">
        <div className="c-tile">
          <span className="c-tile-num">{fmtX(s.timesCheaper)}×</span>
          <span className="c-tile-label">cheaper per task than an {s.vsModel} agent</span>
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

      <div className="c-legend" aria-hidden>
        <span>
          <i className="engine" /> Action Engine (measured)
        </span>
        <span>
          <i className="frontier" /> Frontier AI model doing the task itself (estimated)
        </span>
      </div>
      <div className="c-charts">
        <BarChart title="Cost per task" rows={rows} value={(r) => r.costUsd} format={fmtUsd} />
        <BarChart title="Time per task" rows={rows} value={(r) => r.seconds} format={fmtSec} />
      </div>

      <details className="c-details">
        <summary>How we estimate this</summary>
        <p className="c-muted c-small">
          Action Engine figures are{" "}
          {stats.executions.source === "measured" ? `averaged from the last ${stats.executions.measured} verified tasks` : "our standard compute charge until enough tasks have run"}.{" "}
          The frontier figures are an estimate: a browsing agent takes about {f.stepsPerTask} steps for a short task, reading about{" "}
          {(f.inputTokensPerStep / 1000).toFixed(0)}k tokens (page, instructions and history) and writing about {f.outputTokensPerStep} tokens (reasoning and the next
          click) per step, at roughly {f.secondsPerStep} seconds a step. Priced at published per-token list prices. At this rate, 1,000 tasks save about{" "}
          {fmtUsd(s.savedPer1000TasksUsd)} compared with {s.vsModel}.
        </p>
        <table className="c-table">
          <thead>
            <tr>
              <th scope="col">Approach</th>
              <th scope="col">Cost per task</th>
              <th scope="col">Time per task</th>
              <th scope="col">Model tokens</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <th scope="row">{r.label}</th>
                <td>{fmtUsd(r.costUsd)}</td>
                <td>{fmtSec(r.seconds)}</td>
                <td>{r.tokens ? r.tokens.toLocaleString() : "0"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
