"use client";

import type { ActionDTO, ExecutionResultDTO } from "@iae/shared-types";
import {
  ArrowUp,
  BookOpen,
  Building2,
  ChevronDown,
  CloudSun,
  Cpu,
  Leaf,
  Loader2,
  MinusCircle,
  Plane,
  TrainFront,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Gauge,
  HelpCircle,
  Home,
  LayoutGrid,
  Menu,
  MessageSquare,
  Plus,
  Search,
  SquareSlash,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { LiquidMetal } from "@/components/nexa/liquid-metal";
import { TesseractMark } from "@/components/nexa/logo";
import { ThinkingOrb } from "@/components/nexa/thinking-orb";
import { type ActionRef, COMMANDS, type Conversation, type Message, loadChats, newId, respond, saveChats } from "./assistant";
import { FieldInput } from "./field-input";
import { type GoalResult, type Step, mcpCalls, runGoal } from "./goals";
import { coerce, consumerApi, fieldsOf, outcomeOf, siteName } from "./lib";
import { Readable } from "./readable";
import { SpeedTest } from "./speed-test";
import { useStats } from "./stats";

/** Real goals, each done end to end by chaining tested actions on several websites. */
const STARTERS = [
  { icon: Plane, title: "Plan a weekend in Lisbon", sub: "Weather, holidays and money, from 4 sites", send: "Plan a weekend in Lisbon" },
  { icon: TrainFront, title: "Is the Tube running?", sub: "Every London line, live from TfL", send: "Is the London Tube running right now?" },
  { icon: Leaf, title: "Cleanest time for the dishwasher", sub: "UK grid forecast for your postcode", send: "When is the best time to run my dishwasher in SW1A?" },
  { icon: Cpu, title: "What's big in tech today", sub: "The Hacker News front page", send: "What's big in tech today?" },
];

export function ChatApp() {
  const { stats } = useStats();
  const [chats, setChats] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [menu, setMenu] = useState(false);
  const [view, setView] = useState<"chat" | "test">("chat");
  const [drawer, setDrawer] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChats(loadChats());
    const goal = new URLSearchParams(window.location.search).get("goal");
    if (goal) {
      window.history.replaceState(null, "", window.location.pathname);
      setPendingGoal(goal.slice(0, 200));
    }
  }, []);
  const [pendingGoal, setPendingGoal] = useState<string | null>(null);
  useEffect(() => {
    if (pendingGoal) {
      setPendingGoal(null);
      void send(pendingGoal);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingGoal]);
  const active = chats.find((c) => c.id === activeId) ?? null;
  const messages = active?.messages ?? [];

  useEffect(() => {
    void endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, thinking]);

  const slash = draft.startsWith("/") && !draft.includes(" ") ? COMMANDS.filter((c) => c.cmd.startsWith(draft.toLowerCase())) : [];

  function update(id: string, fn: (c: Conversation) => Conversation, seed?: Conversation) {
    setChats((prev) => {
      const base = prev.find((c) => c.id === id) ?? seed;
      if (!base) return prev;
      const next = [fn(base), ...prev.filter((c) => c.id !== id)];
      saveChats(next);
      return next;
    });
  }

  function newChat() {
    setView("chat");
    setActiveId(null);
    setDraft("");
    setDrawer(false);
    inputRef.current?.focus();
  }

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || thinking) return;
    setView("chat");
    // A bare command that needs words gets a reply with examples, and stays in the box ready to finish.
    const bare = /^\/(find|run|search|do)$/i.test(text);
    setDraft(bare ? `${text} ` : "");
    setMenu(false);
    const id = activeId ?? newId();
    const seed: Conversation = { id, title: text.replace(/^\/\w+\s*/, "") || text, updated: Date.now(), messages: [] };
    const user: Message = { id: newId(), role: "user", text };
    setActiveId(id);
    update(id, (c) => ({ ...c, updated: Date.now(), messages: [...c.messages, user] }), seed);
    setThinking(true);
    const history = (chats.find((c) => c.id === id)?.messages ?? []).flatMap((m) => (m.role === "user" && !m.text.startsWith("/") ? [m.text] : [])).slice(-3);
    const res = await respond(text, { siteNames: stats?.siteNames, siteCount: stats?.siteCount, actionCount: stats?.actionCount, history });
    setThinking(false);
    if (res === "clear") {
      setChats((prev) => {
        const next = prev.filter((c) => c.id !== id);
        saveChats(next);
        return next;
      });
      newChat();
      return;
    }
    update(id, (c) => ({ ...c, updated: Date.now(), messages: [...c.messages, res] }), seed);
    if (bare) inputRef.current?.focus();
  }

  const recent = useMemo(() => [...chats].sort((a, b) => b.updated - a.updated).slice(0, 12), [chats]);
  const site = (s: string) => stats?.siteNames[s] ?? siteName(s);

  return (
    <div className="chat">
      <div className={`c-scrim ${drawer ? "show" : ""}`} onClick={() => setDrawer(false)} aria-hidden />
      <aside className={`chat-side ${drawer ? "show" : ""}`} aria-label="Tesseract">
        <div className="chat-side-top">
          <Link href="/" aria-label="Tesseract home" className="chat-logo">
            <TesseractMark size={44} />
          </Link>
          <button className="chat-icon-btn" onClick={newChat} aria-label="New chat" title="New chat">
            <Plus size={18} />
          </button>
          <button className="chat-icon-btn chat-close" onClick={() => setDrawer(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <nav className="chat-nav" aria-label="Main">
          <button className={view === "chat" ? "active" : ""} onClick={newChat}>
            <MessageSquare size={18} /> Chat
          </button>
          <button
            className={view === "test" ? "active" : ""}
            onClick={() => {
              setView("test");
              setDrawer(false);
            }}
          >
            <Gauge size={18} /> Speed test
          </button>
          <Link href="/app/business/directory">
            <Compass size={18} /> Explore websites
          </Link>
          <Link href="/app/business">
            <Building2 size={18} /> For businesses
          </Link>
          <Link href="/app/docs">
            <BookOpen size={18} /> Docs
          </Link>
          <Link href="/">
            <Home size={18} /> Home
          </Link>
        </nav>
        <div className="chat-recent">
          <p className="chat-recent-h">Recent</p>
          {recent.length === 0 ? <p className="chat-recent-empty">Your chats appear here. They stay in this browser.</p> : null}
          {recent.map((c) => (
            <button
              key={c.id}
              className={`chat-recent-item ${c.id === activeId ? "active" : ""}`}
              onClick={() => {
                setView("chat");
                setActiveId(c.id);
                setDrawer(false);
              }}
            >
              {c.title}
            </button>
          ))}
        </div>
        {stats ? (
          <p className="chat-meta chat-side-foot">
            {stats.siteCount} sites · {stats.actionCount} actions · updated daily
          </p>
        ) : null}
      </aside>

      <section className="chat-main">
        <header className="chat-top">
          <button className="chat-icon-btn chat-menu" onClick={() => setDrawer(true)} aria-label="Open menu">
            <Menu size={18} />
          </button>
          <LiquidMetal href="/app/business#connect" size="sm">
            Get API key
          </LiquidMetal>
        </header>

        {view === "test" ? (
          <div className="chat-body">
            <SpeedTest />
          </div>
        ) : (
        <div className={`chat-body ${messages.length ? "" : "empty"}`}>
          {messages.length === 0 ? (
            <div className="chat-hello">
              <TesseractMark size={92} className="chat-hello-mark" />
              <span className="chat-demo-tag">Demo</span>
              <h1>What do you want to get done?</h1>
              <p>
                This shows what an AI agent connected to Tesseract gets. Give it a goal: it runs tested actions on real websites and you see the
                exact information the agent receives back.
              </p>
            </div>
          ) : (
            <ol className="chat-thread" aria-live="polite">
              {messages.map((m) =>
                m.role === "user" ? (
                  <li key={m.id} className="chat-msg user">
                    <p>{m.text}</p>
                  </li>
                ) : (
                  <li key={m.id} className={`chat-msg nexa ${m.kind ?? ""}`}>
                    <span className="chat-avatar" aria-hidden>
                      <TesseractMark size={18} />
                    </span>
                    <div className="chat-msg-body">
                      <p>{m.text}</p>
                      {m.kind === "goal" && m.goal ? (
                        <GoalCard
                          goal={m.goal}
                          saved={m.result}
                          onDone={(result) =>
                            update(activeId!, (c) => ({ ...c, messages: c.messages.map((x) => (x.id === m.id && x.role === "nexa" ? { ...x, result } : x)) }))
                          }
                        />
                      ) : null}
                      {m.actions?.length ? (
                        <ul className="chat-acts">
                          {m.actions.map((a) => (
                            <ActionCard key={a.key} a={a} site={site(a.serviceSlug)} open={m.actions!.length === 1} />
                          ))}
                        </ul>
                      ) : null}
                      {m.chips?.length ? (
                        <div className="c-chips">
                          {m.chips.map((c) => (
                            <button key={c.label} className="c-chip" onClick={() => void send(c.send)}>
                              {c.label}
                            </button>
                          ))}
                        </div>
                      ) : null}
                      {m.links?.length ? (
                        <div className="chat-links">
                          {m.links.map((l) => (
                            <Link key={l.href} href={l.href} className="c-link">
                              {l.label} <ExternalLink size={14} />
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </li>
                ),
              )}
              {thinking ? (
                <li className="chat-msg nexa">
                  <ThinkingOrb label="Tesseract is looking…" />
                </li>
              ) : null}
              <div ref={endRef} />
            </ol>
          )}

          <form
            className="chat-composer"
            onSubmit={(e) => {
              e.preventDefault();
              void send(draft);
            }}
          >
            {slash.length || menu ? (
              <ul className="chat-cmds" role="listbox" aria-label="Commands">
                {(slash.length ? slash : COMMANDS).map((c) => (
                  <li key={c.cmd}>
                    <button
                      type="button"
                      onClick={() => {
                        setMenu(false);
                        if (c.args) {
                          setDraft(`${c.cmd} `);
                          inputRef.current?.focus();
                        } else void send(c.cmd);
                      }}
                    >
                      <span className="chat-kbd">{c.cmd}</span>
                      {c.args ? <span className="chat-meta">{c.args}</span> : null}
                      <span className="chat-cmd-desc">{c.desc}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              autoFocus
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(draft);
                }
                if (e.key === "Escape") setMenu(false);
              }}
              placeholder="Tell Tesseract what to do…"
              aria-label="Message Tesseract"
            />
            <div className="chat-composer-row">
              <button type="button" className="chat-icon-btn" aria-label="Commands" aria-expanded={menu} onClick={() => setMenu(!menu)} title="Commands">
                <SquareSlash size={18} />
              </button>
              <button type="button" className="chat-icon-btn" aria-label="Browse categories" onClick={() => void send("/categories")} title="Browse categories">
                <LayoutGrid size={18} />
              </button>
              <span className="chat-meta chat-hint">/ for commands · tested websites only</span>
              <LiquidMetal type="submit" icon className="chat-send-lm" aria-label="Send" disabled={!draft.trim() || thinking}>
                <ArrowUp size={18} />
              </LiquidMetal>
            </div>
          </form>

          {messages.length === 0 ? (
            <div className="chat-cards">
              {STARTERS.map(({ icon: Icon, title, sub, send: s }) => (
                <button key={title} className="chat-card" onClick={() => void send(s)}>
                  <Icon size={20} aria-hidden />
                  <b>{title}</b>
                  <span>{sub}</span>
                </button>
              ))}
            </div>
          ) : null}
          {messages.length === 0 ? (
            <button className="chat-test-link" onClick={() => setView("test")}>
              <Gauge size={16} aria-hidden /> Run the live test: the same question with and without Tesseract
            </button>
          ) : null}
        </div>
        )}
      </section>
    </div>
  );
}

/** A tested action inside a reply: opens into a small form and runs right in the chat. */
function ActionCard({ a, site, open: startOpen }: { a: ActionRef; site: string; open: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const [action, setAction] = useState<ActionDTO | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [confirming, setConfirming] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResultDTO | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && !action) consumerApi.get(a.key).then(setAction, (e: Error) => setError(e.message));
  }, [open, action, a.key]);

  const fields = action ? fieldsOf(action) : [];
  const missing = fields.filter((f) => f.required && !(values[f.name] ?? "").trim());
  const changes = action ? action.sideEffect !== "read" : false;

  async function go() {
    if (!action) return;
    setConfirming(false);
    setRunning(true);
    setError(null);
    setResult(null);
    const inputs: Record<string, unknown> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (v) inputs[f.name] = coerce(f, v);
    }
    try {
      setResult(await consumerApi.run(action.key, inputs));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
    setRunning(false);
  }

  const outcome = result ? outcomeOf(result) : null;

  return (
    <li className={`chat-act ${open ? "open" : ""}`}>
      <button className="chat-act-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>
          <span className="chat-act-name">{a.name}</span>
          <span className="chat-act-site">{site}</span>
        </span>
        <span className="chat-act-go">{open ? "Close" : "Use"}</span>
      </button>
      {open ? (
        <div className="chat-act-body">
          {!action && !error ? <p className="c-muted c-small">Loading…</p> : null}
          {action ? (
            <form
              className="c-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (missing.length) return;
                if (changes) setConfirming(true);
                else void go();
              }}
            >
              {fields.length === 0 ? <p className="c-muted c-small">Nothing to fill in.</p> : null}
              {fields.map((f) => (
                <FieldInput key={f.name} field={f} value={values[f.name] ?? ""} onChange={(v) => setValues({ ...values, [f.name]: v })} />
              ))}
              {confirming ? (
                <div className="c-confirm">
                  <p>
                    <b>Please confirm.</b> This will change something on {site}.
                  </p>
                  <div className="c-row">
                    <LiquidMetal onClick={() => setConfirming(false)}>
                      Cancel
                    </LiquidMetal>
                    <LiquidMetal onClick={() => void go()}>
                      Yes, do it
                    </LiquidMetal>
                  </div>
                </div>
              ) : (
                <div className="c-row">
                  <LiquidMetal type="submit" disabled={running || missing.length > 0}>
                    {running ? "Working…" : "Run it"}
                  </LiquidMetal>
                  <LiquidMetal href={`/app/do/${encodeURIComponent(a.key)}`}>Open full page</LiquidMetal>
                </div>
              )}
            </form>
          ) : null}
          {running ? <ThinkingOrb detail={`Running a tested action on ${site}`} /> : null}
          {error ? <p className="c-note bad">{error}</p> : null}
          {result && outcome ? (
            <section className={`c-result ${outcome.tone}`}>
              <div className="c-result-head">
                {outcome.tone === "good" ? <CheckCircle2 size={20} /> : outcome.tone === "bad" ? <XCircle size={20} /> : <Clock size={20} />}
                <div>
                  <p className="c-result-title">{outcome.title}</p>
                  {outcome.detail ? <p className="c-muted c-small">{outcome.detail}</p> : null}
                </div>
              </div>
              {result.execution.status === "VERIFIED_SUCCESS" && result.output != null ? (
                <div className="c-result-body">
                  <Readable value={result.output} />
                </div>
              ) : null}
            </section>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

const STEP_ICON = { pending: Clock, running: Loader2, done: CheckCircle2, failed: XCircle, skipped: MinusCircle } as const;

/** A goal being done live: each step is one tested action on one website, then a short plain answer. */
function GoalCard({ goal, saved, onDone }: { goal: import("./goals").Goal; saved?: GoalResult; onDone: (r: GoalResult) => void }) {
  const [steps, setSteps] = useState<Step[]>(saved?.steps ?? []);
  const [result, setResult] = useState<GoalResult | null>(saved ?? null);
  const [showAgent, setShowAgent] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (saved || started.current) return;
    started.current = true;
    void runGoal(goal, setSteps).then((r) => {
      setResult(r);
      setSteps(r.steps);
      onDone(r);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sites = new Set(steps.filter((s) => s.status === "done").map((s) => s.site)).size;
  const ms = steps.reduce((a, s) => a + (s.ms ?? 0), 0);

  return (
    <div className="goal">
      <ol className="goal-steps">
        {steps.map((s, i) => {
          const Icon = STEP_ICON[s.status];
          return (
            <li key={i} className={`goal-step ${s.status}`}>
              <Icon size={16} className={s.status === "running" ? "spin" : ""} aria-hidden />
              <span className="goal-step-label">{s.label}</span>
              <span className="goal-step-site">{s.site}</span>
              {s.ms !== undefined ? <span className="goal-step-ms">{(s.ms / 1000).toFixed(1)}s</span> : null}
              {s.note && s.status !== "done" ? <span className="goal-step-note">{s.note}</span> : null}
            </li>
          );
        })}
        {!result && !steps.length ? (
          <li className="goal-step running">
            <Loader2 size={16} className="spin" aria-hidden />
            <span className="goal-step-label">Starting…</span>
          </li>
        ) : null}
      </ol>

      {result ? (
        result.brief.length ? (
          <div className="goal-brief">
            <span className="goal-kicker">What a connected agent gets back</span>
            <b className="goal-title">{result.title}</b>
            <dl>
              {result.brief.map((l, i) => (
                <div key={i} className="goal-line">
                  <dt>{l.label}</dt>
                  <dd>{l.href ? <a href={l.href} target="_blank" rel="noreferrer">{l.text}</a> : l.text}</dd>
                </div>
              ))}
            </dl>
            <p className="goal-foot">
              <CloudSun size={14} aria-hidden /> {steps.filter((s) => s.status === "done").length} tested actions on {sites} {sites === 1 ? "site" : "sites"} · {(ms / 1000).toFixed(1)}s · every call checked and receipted
            </p>
          </div>
        ) : (
          <p className="goal-foot">Couldn&apos;t finish this one right now. The sites above said why; try again in a minute.</p>
        )
      ) : null}

      {result && steps.some((s) => s.status !== "skipped") ? (
        <div className="goal-agent">
          <button type="button" className="goal-agent-toggle" aria-expanded={showAgent} onClick={() => setShowAgent(!showAgent)}>
            <ChevronDown size={14} className={showAgent ? "open" : ""} aria-hidden /> What a connected AI agent sends to do this
          </button>
          {showAgent ? (
            <div className="goal-agent-body">
              <p>
                Connect Tesseract to Claude, ChatGPT or any MCP agent once, and every tested action becomes a tool it can call. These are the exact calls made above:
              </p>
              <pre tabIndex={0}>{mcpCalls(steps)}</pre>
              <Link href="/app/business#connect" className="c-link">
                Connect your agent <ExternalLink size={14} />
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
