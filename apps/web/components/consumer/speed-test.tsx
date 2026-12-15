"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidMetal } from "@/components/nexa/liquid-metal";
import { TesseractMark } from "@/components/nexa/logo";
import { BRAND, LOGO } from "./stats";

type Side = "tesseract" | "claude";
type Measured = { side: Side; prompt: string; model: string; answer: string; inputTokens: number; outputTokens: number; ms: number; costUsd: number; steps: string[]; at: string };
type Info = { available: boolean; model: string; prompts: Array<{ id: string; text: string }> };
type Run = { status: "idle" | "running" | "done" | "failed"; result?: Measured; live?: boolean; reason?: string };

const SIDES: Array<{ side: Side; title: string; sub: string }> = [
  { side: "tesseract", title: "With Tesseract", sub: "Tesseract runs the matching tested action; the model reads the result." },
  { side: "claude", title: "Claude on its own", sub: "The same model searches the web and reads pages." },
];

const WHY: Record<string, string> = {
  disabled: "The live test is switched off right now.",
  not_configured: "The live test isn't set up on this site yet.",
  rate_limited: "You've run the test many times. Try again in an hour.",
  busy: "Several tests are running right now. Try again in a moment.",
  budget: "Today's live test budget is used up. Try again tomorrow.",
  run_failed: "This run didn't finish. Try again.",
  actions_down: "Tesseract couldn't get live results from its actions on this run, so there is nothing to compare.",
};

const num = (n: number) => n.toLocaleString("en-US");
const secs = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
const times = (r: number) => (r >= 10 ? Math.round(r).toString() : r.toFixed(1));
const total = (m: Measured) => m.inputTokens + m.outputTokens;
/** "claude-haiku-5-5" reads as "Claude Haiku 5.5". */
const modelName = (id: string) => {
  const [, family, ...version] = id.split("-");
  return family ? `Claude ${family.charAt(0).toUpperCase()}${family.slice(1)}${version.length ? ` ${version.filter((v) => /^\d{1,2}$/.test(v)).join(".")}` : ""}`.trim() : id;
};

/** "used 12× fewer tokens": says whichever is true, including when Tesseract comes out behind. */
function versus(tess: number, plain: number, less: string, more: string): string {
  if (tess === plain) return `the same ${less.split(" ").pop()}`;
  return tess < plain ? `${times(plain / Math.max(tess, 1))}× ${less}` : `${times(tess / Math.max(plain, 1))}× ${more}`;
}

async function runSide(prompt: string, side: Side): Promise<Run> {
  try {
    const res = await fetch("/api/compare", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt, side }), cache: "no-store" });
    const data = (await res.json().catch(() => null)) as { result?: Measured; live?: boolean; reason?: string } | null;
    if (data?.result) return { status: "done", result: data.result, live: data.live, reason: data.reason };
    return { status: "failed", reason: data?.reason ?? "run_failed" };
  } catch {
    return { status: "failed", reason: "run_failed" };
  }
}

const MEASURES = [
  { id: "time", tab: "Time", title: "Time to answer", value: (m: Measured) => m.ms, format: secs, less: "faster", more: "slower" },
  { id: "tokens", tab: "Tokens", title: "Tokens used", value: total, format: num, less: "fewer tokens", more: "more tokens" },
  { id: "cost", tab: "Cost", title: "Cost per question", value: (m: Measured) => m.costUsd, format: (v: number) => `$${v.toFixed(4)}`, less: "cheaper", more: "more expensive" },
] as const;

/** The two measured runs side by side, in the same chart style as the comparison on the main page. */
function MeasuredChart({ t, c }: { t: Measured; c: Measured }) {
  const [measure, setMeasure] = useState<(typeof MEASURES)[number]["id"]>("time");
  const m = MEASURES.find((x) => x.id === measure)!;
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setSeen(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const a = m.value(t);
  const b = m.value(c);
  const top = Math.max(a, b, 1e-9) * 1.04;
  const ratio = a === b ? null : a < b ? `${times(b / Math.max(a, 1e-9))}× ${m.less}` : `${times(a / Math.max(b, 1e-9))}× ${m.more}`;
  const rows = [
    { kind: "engine", name: "Tesseract", small: `${modelName(t.model)} + tested actions`, v: a, color: "#ffffff" },
    { kind: "frontier", name: modelName(c.model), small: "Anthropic · on its own, web search", v: b, color: BRAND.Anthropic ?? "#fd6e6e" },
  ] as const;
  return (
    <figure className={`cc st-cc ${seen ? "seen" : ""}`}>
      <header className="cc-head">
        <span className="cc-icon" aria-hidden>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 18h16M7 14v4M12 9v9M17 5v13" />
          </svg>
        </span>
        <span className="cc-titles">
          <figcaption className="cc-title">{m.title}</figcaption>
          <span className="cc-sub">
            Same model both runs: {modelName(c.model)} ({c.model})
          </span>
        </span>
        <span className="cc-toggle" role="tablist" aria-label="Measure">
          {MEASURES.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={measure === x.id} className={measure === x.id ? "on" : ""} onClick={() => setMeasure(x.id)}>
              {x.tab}
            </button>
          ))}
        </span>
      </header>
      <div className="cc-body">
        <div className="cc-rows" role="list">
          {rows.map((r, i) => {
            const pct = Math.max(0.6, (r.v / top) * 100);
            return (
              <div key={`${measure}-${r.kind}`} role="listitem" className={`cc-row ${r.kind}`} style={{ "--bar": r.color, "--i": i } as React.CSSProperties} aria-label={`${r.name}, ${r.small}: ${m.format(r.v)}`}>
                <span className={`cc-badge ${r.kind === "frontier" ? "logo" : ""}`} aria-hidden>
                  {r.kind === "engine" ? <TesseractMark size={16} weight={1.4} className="cc-mark" /> : <img src={LOGO.Anthropic} alt="" width={24} height={24} loading="lazy" decoding="async" />}
                </span>
                <span className="cc-name">
                  {r.name}
                  <small>{r.small}</small>
                </span>
                <span className="cc-track">
                  <span className="cc-fill" style={{ width: seen ? `${pct}%` : "0%" }} />
                  <span className="cc-dot" style={{ left: seen ? `${pct}%` : "0%" }} />
                </span>
                <span className="cc-val">{m.format(r.v)}</span>
              </div>
            );
          })}
        </div>
        <p className="cc-note">
          <span aria-hidden>✦</span>
          {ratio ? (
            <>
              With Tesseract, {modelName(t.model)} {measure === "time" ? "answered" : measure === "tokens" ? "used" : "was"} <b>{ratio}</b> on this run.
            </>
          ) : (
            <>Both runs came out the same on this measure.</>
          )}
        </p>
      </div>
    </figure>
  );
}

/** One button: the same question goes to the model twice, with and without Tesseract, and both runs are measured. */
export function SpeedTest() {
  const [info, setInfo] = useState<Info | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [runs, setRuns] = useState<Record<Side, Run>>({ tesseract: { status: "idle" }, claude: { status: "idle" } });
  const [elapsed, setElapsed] = useState(0);
  const latest = useRef(0);
  const started = useRef(0);

  useEffect(() => {
    void fetch("/api/compare")
      .then((r) => (r.ok ? (r.json() as Promise<Info>) : null))
      .then((i) => {
        if (!i) return;
        setInfo(i);
        setPrompt(i.prompts[0]?.id ?? null);
      })
      .catch(() => undefined);
  }, []);

  const running = runs.tesseract.status === "running" || runs.claude.status === "running";
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setElapsed(Date.now() - started.current), 100);
    return () => clearInterval(t);
  }, [running]);

  function start() {
    if (!prompt || running) return;
    started.current = Date.now();
    setElapsed(0);
    setRuns({ tesseract: { status: "running" }, claude: { status: "running" } });
    // Results from an earlier click or another question are ignored.
    const mine = ++latest.current;
    for (const { side } of SIDES) void runSide(prompt, side).then((r) => mine === latest.current && setRuns((prev) => ({ ...prev, [side]: r })));
  }

  const question = info?.prompts.find((p) => p.id === prompt)?.text;
  const t = runs.tesseract.result;
  const c = runs.claude.result;
  const both = t && c && !running ? { t, c } : null;

  return (
    <div className="st">
      <header className="st-head">
        <span className="chat-demo-tag">Live test</span>
        <h1>Same question, with and without Tesseract</h1>
        <p>
          One click sends the same question to the same AI model twice. One run uses Tesseract&apos;s tested actions; the other searches the web on its own. Both are
          real runs, and the tokens and time are measured as they happen.
        </p>
        {info ? (
          <p className="st-model">
            <span>Model for both runs</span>
            <b>{modelName(info.model)}</b>
            <code>{info.model}</code>
          </p>
        ) : null}
      </header>

      <div className="c-chips st-prompts" role="radiogroup" aria-label="Question">
        {(info?.prompts ?? []).map((p) => (
          <button
            key={p.id}
            role="radio"
            aria-checked={p.id === prompt}
            className={`c-chip ${p.id === prompt ? "active" : ""}`}
            disabled={running}
            onClick={() => {
              latest.current += 1;
              setPrompt(p.id);
              setRuns({ tesseract: { status: "idle" }, claude: { status: "idle" } });
            }}
          >
            {p.text}
          </button>
        ))}
      </div>

      <div className="st-run">
        <LiquidMetal onClick={start} disabled={!info?.available || !prompt || running}>
          {running ? "Running…" : runs.tesseract.status === "idle" ? "Run test" : "Run again"}
        </LiquidMetal>
        {info && !info.available ? <span className="c-muted c-small">{WHY.not_configured}</span> : null}
      </div>

      <div className="st-cols">
        {SIDES.map(({ side, title, sub }) => {
          const run = runs[side];
          const r = run.result;
          return (
            <section key={side} className={`st-col ${side}`} aria-label={title}>
              <h2>
                <span className="st-dot" aria-hidden /> {title}
              </h2>
              {r || info ? <p className="st-model-tag">{modelName(r?.model ?? info!.model)} {side === "tesseract" ? "+ Tesseract actions" : "+ web search"}</p> : null}
              <p className="c-muted c-small">{sub}</p>
              <dl className="st-figures">
                <div>
                  <dt>Tokens</dt>
                  <dd>{r ? num(total(r)) : "–"}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{run.status === "running" ? secs(elapsed) : r ? secs(r.ms) : "–"}</dd>
                </div>
              </dl>
              {run.status === "running" ? <p className="c-muted c-small">Working…</p> : null}
              {run.status === "failed" ? <p className="st-note">{WHY[run.reason ?? ""] ?? WHY.run_failed}</p> : null}
              {r ? (
                <>
                  <p className="st-answer">{r.answer}</p>
                  <p className="chat-meta">
                    {num(r.inputTokens)} in · {num(r.outputTokens)} out · {r.steps.join(" → ")}
                  </p>
                  {run.live === false ? (
                    <p className="st-note">
                      {run.reason === "recent"
                        ? `Measured live at ${new Date(r.at).toLocaleString()}. This side costs about fifteen times as much to run, so it is re-measured a few times a day.`
                        : `${WHY[run.reason ?? ""] ?? ""} Showing the last live run, measured ${new Date(r.at).toLocaleString()}.`}
                    </p>
                  ) : null}
                </>
              ) : null}
            </section>
          );
        })}
      </div>

      {both ? (
        <section className="st-diff" aria-live="polite">
          <p className="st-verdict">
            With Tesseract, the model used <b>{versus(total(both.t), total(both.c), "fewer tokens", "more tokens")}</b> and finished{" "}
            <b>{versus(both.t.ms, both.c.ms, "faster", "slower")}</b>.
          </p>
          <MeasuredChart t={both.t} c={both.c} />
        </section>
      ) : null}

      <p className="c-muted c-small st-foot">
        {question ? <>Question sent to both: &ldquo;{question}&rdquo; </> : null}
        Both runs use the same model{info ? ` (${info.model})` : ""}. Tokens are every input and output token the model used across the whole run, including what it
        read from tools or search results. Time is start to final answer, measured on our server; on the Tesseract side it includes finding the matching action in the library and running it before the model starts. Cost is the model&rsquo;s list price for those tokens plus the web search fee. Results vary from run to run.
      </p>
    </div>
  );
}
