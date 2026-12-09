"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidMetal } from "@/components/nexa/liquid-metal";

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
  rate_limited: "You've run the test several times. Try again in an hour.",
  budget: "Today's live test budget is used up. Try again tomorrow.",
  run_failed: "This run didn't finish. Try again.",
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

/** One button: the same question goes to the model twice, with and without Tesseract, and both runs are measured. */
export function SpeedTest() {
  const [info, setInfo] = useState<Info | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [runs, setRuns] = useState<Record<Side, Run>>({ tesseract: { status: "idle" }, claude: { status: "idle" } });
  const [elapsed, setElapsed] = useState(0);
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
    for (const { side } of SIDES) void runSide(prompt, side).then((r) => setRuns((prev) => ({ ...prev, [side]: r })));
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
                      {WHY[run.reason ?? ""] ?? ""} Showing the last live run, measured {new Date(r.at).toLocaleString()}.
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
          <div className="st-legend" aria-hidden>
            <span>
              <i className="tesseract" /> {modelName(both.t.model)} with Tesseract
            </span>
            <span>
              <i className="claude" /> {modelName(both.c.model)} on its own
            </span>
          </div>
          <div className="st-charts">
            {(
              [
                ["Tokens", total(both.t), total(both.c), num, "fewer", "more"],
                ["Time", both.t.ms, both.c.ms, secs, "faster", "slower"],
                ["Cost", both.t.costUsd, both.c.costUsd, (v: number) => `$${v.toFixed(4)}`, "cheaper", "dearer"],
              ] as const
            ).map(([label, a, b, fmt, less, more]) => {
              const max = Math.max(a, b, 1e-9);
              const ratio = a === b ? "the same" : a < b ? `${times(b / Math.max(a, 1e-9))}× ${less}` : `${times(a / Math.max(b, 1e-9))}× ${more}`;
              return (
                <figure key={label} className="st-chart" aria-label={`${label}: ${fmt(a)} with Tesseract, ${fmt(b)} for Claude on its own`}>
                  <figcaption>
                    <span>{label}</span>
                    <b>{ratio}</b>
                  </figcaption>
                  <div className="st-plot">
                    {(
                      [
                        ["tesseract", a],
                        ["claude", b],
                      ] as const
                    ).map(([who, v]) => (
                      <div key={who} className="st-column">
                        <span className="st-column-value">{fmt(v)}</span>
                        <span className={`st-column-bar ${who}`} style={{ height: `${Math.max(2, (v / max) * 100)}%` }} />
                      </div>
                    ))}
                  </div>
                </figure>
              );
            })}
          </div>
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
