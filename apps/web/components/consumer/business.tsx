"use client";

import { Check, Copy, KeyRound, Plug, Terminal } from "lucide-react";
import { useState } from "react";
import { LiquidMetal } from "@/components/nexa/liquid-metal";

type Tab = "mcp" | "api";

export function BusinessView({ apiUrl }: { apiUrl: string }) {
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [key, setKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("mcp");

  const shownKey = key ?? "YOUR_API_KEY";
  const mcpUrl = `${apiUrl}/mcp`;

  async function createKey(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/business/keys", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ company, email }) });
      const data = (await res.json()) as { key?: string; error?: { message?: string } };
      if (!res.ok || !data.key) throw new Error(data.error?.message ?? "Couldn't create your key.");
      setKey(data.key);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't create your key.");
    }
    setBusy(false);
  }

  const claudeCode = `claude mcp add --transport http action-engine ${mcpUrl} \\\n  --header "Authorization: Bearer ${shownKey}"`;
  const mcpJson = JSON.stringify({ mcpServers: { "action-engine": { type: "http", url: mcpUrl, headers: { Authorization: `Bearer ${shownKey}` } } } }, null, 2);
  const curlSearch = `curl ${apiUrl}/v1/actions/search \\\n  -H "Authorization: Bearer ${shownKey}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"query": "groundhog"}'`;
  const curlRun = `curl ${apiUrl}/v1/executions \\\n  -H "Authorization: Bearer ${shownKey}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"action": "web.groundhog_day_groundhogs.list", "inputs": {}, "constraints": {"environment": "sandbox"}}'`;

  return (
    <>
      <h2 className="c-title">Use it in your product</h2>
      <p className="c-muted">
        Give your AI agent or app access to every tested action on this site. Connect over MCP for AI assistants, or call the REST API directly.
      </p>

      <section className="c-step">
        <div className="c-step-head">
          <KeyRound size={20} />
          <h2>1. Get an API key</h2>
        </div>
        {key ? (
          <div className="c-keybox">
            <p>
              <b>Here&rsquo;s your key.</b> Copy it now. For security we won&rsquo;t show it again.
            </p>
            <CodeBlock text={key} />
          </div>
        ) : (
          <form className="c-form" onSubmit={createKey}>
            <label className="c-field">
              <span>Company name</span>
              <input value={company} onChange={(e) => setCompany(e.target.value)} required minLength={2} maxLength={60} />
            </label>
            <label className="c-field">
              <span>
                Work email <span className="c-muted">(one key per person)</span>
              </span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={120} />
            </label>
            <LiquidMetal type="submit" disabled={busy || company.trim().length < 2 || !email.includes("@")}>
              {busy ? "Creating…" : "Create API key"}
            </LiquidMetal>
            {error ? <p className="c-note bad">{error}</p> : null}
          </form>
        )}
        <p className="c-small c-muted">Preview keys can search and run actions in the test environment. They can&rsquo;t change any settings.</p>
      </section>

      <section className="c-step">
        <div className="c-step-head">
          <Plug size={20} />
          <h2>2. Connect</h2>
        </div>
        <div className="c-tabs" role="tablist">
          <button role="tab" aria-selected={tab === "mcp"} className={tab === "mcp" ? "active" : ""} onClick={() => setTab("mcp")}>
            MCP (AI assistants)
          </button>
          <button role="tab" aria-selected={tab === "api"} className={tab === "api" ? "active" : ""} onClick={() => setTab("api")}>
            REST API
          </button>
        </div>

        {tab === "mcp" ? (
          <div className="c-stack">
            <p>Every tested action shows up as a tool your AI assistant can use. Server address:</p>
            <CodeBlock text={mcpUrl} />
            <p className="c-label">Claude Code</p>
            <CodeBlock text={claudeCode} />
            <p className="c-label">Other MCP clients that support remote servers (JSON config)</p>
            <CodeBlock text={mcpJson} />
          </div>
        ) : (
          <div className="c-stack">
            <p>Search for an action, then run it. Every run returns the result and a receipt you can verify.</p>
            <p className="c-label">Search</p>
            <CodeBlock text={curlSearch} />
            <p className="c-label">Run</p>
            <CodeBlock text={curlRun} />
            <p>
              <a className="c-link" href={`${apiUrl}/docs`} target="_blank" rel="noreferrer">
                <Terminal size={16} /> Full API reference
              </a>
            </p>
          </div>
        )}
      </section>
    </>
  );
}

function CodeBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="c-code">
      <pre tabIndex={0}>{text}</pre>
      <button
        className="c-icon-btn"
        aria-label="Copy"
        onClick={() => {
          void navigator.clipboard?.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          });
        }}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
}
