"use client";

import type { ActionDTO, ExecutionResultDTO } from "@iae/shared-types";
import {
  ArrowUp,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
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
import { GlassLayer } from "@/components/nexa/glass";
import { NexaMark } from "@/components/nexa/logo";
import { ThinkingOrb } from "@/components/nexa/thinking-orb";
import { type ActionRef, COMMANDS, type Conversation, type Message, loadChats, newId, respond, saveChats } from "./assistant";
import { FieldInput } from "./field-input";
import { coerce, consumerApi, fieldsOf, outcomeOf, siteName } from "./lib";
import { Readable } from "./readable";
import { useStats } from "./stats";

const STARTERS = [
  { icon: Search, title: "Find", sub: "Search tested actions", send: "/find " },
  { icon: Zap, title: "Run", sub: "Do something on a website", send: "/run " },
  { icon: LayoutGrid, title: "Browse", sub: "Explore by category", send: "/categories" },
  { icon: HelpCircle, title: "Learn", sub: "What Nexa is and does", send: "What is Nexa?" },
];

export function ChatApp() {
  const { stats } = useStats();
  const [chats, setChats] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChats(loadChats());
  }, []);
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
    setActiveId(null);
    setDraft("");
    setDrawer(false);
    inputRef.current?.focus();
  }

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || thinking) return;
    // A bare command that needs words: put it in the box instead of sending it empty.
    if (/^\/(find|run|search|do)$/i.test(text)) {
      setDraft(`${text} `);
      inputRef.current?.focus();
      return;
    }
    setDraft("");
    setMenu(false);
    const id = activeId ?? newId();
    const seed: Conversation = { id, title: text.replace(/^\/\w+\s*/, "") || text, updated: Date.now(), messages: [] };
    const user: Message = { id: newId(), role: "user", text };
    setActiveId(id);
    update(id, (c) => ({ ...c, updated: Date.now(), messages: [...c.messages, user] }), seed);
    setThinking(true);
    const res = await respond(text, { siteNames: stats?.siteNames, siteCount: stats?.siteCount, actionCount: stats?.actionCount });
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
  }

  const recent = useMemo(() => [...chats].sort((a, b) => b.updated - a.updated).slice(0, 12), [chats]);
  const site = (s: string) => stats?.siteNames[s] ?? siteName(s);

  return (
    <div className="chat">
      <div className={`c-scrim ${drawer ? "show" : ""}`} onClick={() => setDrawer(false)} aria-hidden />
      <aside className={`chat-side ${drawer ? "show" : ""}`} aria-label="Nexa">
        <div className="chat-side-top">
          <Link href="/" aria-label="Nexa home" className="chat-logo">
            <NexaMark size={44} />
          </Link>
          <button className="chat-icon-btn" onClick={newChat} aria-label="New chat" title="New chat">
            <Plus size={18} />
          </button>
          <button className="chat-icon-btn chat-close" onClick={() => setDrawer(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <nav className="chat-nav" aria-label="Main">
          <button className="active" onClick={newChat}>
            <MessageSquare size={18} /> Chat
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
            <span className="c-dot" aria-hidden /> {stats.siteCount} sites · {stats.actionCount} actions live
          </p>
        ) : null}
      </aside>

      <section className="chat-main">
        <header className="chat-top">
          <button className="chat-icon-btn chat-menu" onClick={() => setDrawer(true)} aria-label="Open menu">
            <Menu size={18} />
          </button>
          <Link href="/app/business#connect" className="c-btn primary chat-cta">
            Get API key
          </Link>
        </header>

        <div className={`chat-body ${messages.length ? "" : "empty"}`}>
          {messages.length === 0 ? (
            <div className="chat-hello">
              <NexaMark size={92} className="chat-hello-mark" />
              <h1>What do you want to get done?</h1>
              <p>Find, run and verify actions on real websites.</p>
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
                      <NexaMark size={18} />
                    </span>
                    <div className="chat-msg-body">
                      <p>{m.text}</p>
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
                  <ThinkingOrb label="Nexa is looking…" />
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
            <GlassLayer radius={28} tint={0.05} bevelDepth={30} scale={90} />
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
              placeholder="Tell Nexa what to do…"
              aria-label="Message Nexa"
            />
            <div className="chat-composer-row">
              <button type="button" className="chat-icon-btn" aria-label="Commands" aria-expanded={menu} onClick={() => setMenu(!menu)} title="Commands">
                <SquareSlash size={18} />
              </button>
              <button type="button" className="chat-icon-btn" aria-label="Browse categories" onClick={() => void send("/categories")} title="Browse categories">
                <LayoutGrid size={18} />
              </button>
              <span className="chat-meta chat-hint">/ for commands · tested websites only</span>
              <button className="chat-send lg-btn" aria-label="Send" disabled={!draft.trim() || thinking}>
                <GlassLayer tint={0.12} bevelDepth={14} scale={50} body="rgb(40 30 110 / 0.4)" />
                <ArrowUp size={18} className="lg-content" />
              </button>
            </div>
          </form>

          {messages.length === 0 ? (
            <div className="chat-cards">
              {STARTERS.map(({ icon: Icon, title, sub, send: s }) => (
                <button key={title} className="chat-card lg-box" onClick={() => void send(s)}>
                  <GlassLayer radius={22} tint={0.05} bevelDepth={26} scale={90} />
                  <Icon size={20} aria-hidden />
                  <b>{title}</b>
                  <span>{sub}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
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
                    <button type="button" className="c-btn" onClick={() => setConfirming(false)}>
                      Cancel
                    </button>
                    <button type="button" className="c-btn primary" onClick={() => void go()}>
                      Yes, do it
                    </button>
                  </div>
                </div>
              ) : (
                <div className="c-row">
                  <button className="c-btn primary" disabled={running || missing.length > 0}>
                    {running ? "Working…" : "Run it"}
                  </button>
                  <Link href={`/app/do/${encodeURIComponent(a.key)}`} className="c-btn ghost">
                    Open full page
                  </Link>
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
