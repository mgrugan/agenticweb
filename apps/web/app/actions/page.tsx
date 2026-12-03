"use client";

import type { ActionDTO, ExecutionResultDTO } from "@iae/shared-types";
import { useState } from "react";
import { actionLabel, actionTone, api, runLabel, runTone, useData } from "@/lib/api";

/** Sample values that exist in the built-in test services, so "Run" works without typing. */
const SAMPLES: Record<string, string> = {
  orderId: "ORD-123",
  eventId: "EVT-0001",
  subscriptionId: "SUB-001",
  flightId: "FL-SFOJFK-20261218-1",
  query: "headphones",
  q: "headphones",
};

export default function Actions() {
  const actions = useData(api.actions);
  const [open, setOpen] = useState<string | null>(null);
  const [finding, setFinding] = useState<string | null>(null);

  async function findActions() {
    setFinding("Looking for actions…");
    try {
      const { items } = await api.services();
      const jobs = await Promise.all(items.map((s) => api.discover(s.slug)));
      for (;;) {
        const done = (await Promise.all(jobs.map((j) => api.discoveryJob(j.id)))).filter((j) =>
          ["completed", "failed", "cancelled"].includes(j.status),
        ).length;
        setFinding(`Checked ${done} of ${jobs.length} services…`);
        if (done === jobs.length) break;
        await new Promise((r) => setTimeout(r, 1500));
      }
      actions.reload();
      setFinding(null);
    } catch (e) {
      setFinding(e instanceof Error ? e.message : "Something went wrong");
    }
  }

  const list = actions.data?.items ?? [];

  return (
    <>
      <div className="top">
        <div>
          <h1>Actions</h1>
          <p className="lead">Things an AI agent can do through this engine. Open one to try it.</p>
        </div>
        <button className="btn" onClick={findActions} disabled={finding !== null && finding.endsWith("…")}>
          Find new actions
        </button>
      </div>
      {finding ? <p className="muted small" style={{ marginTop: 12 }}>{finding}</p> : null}

      <h2>{list.length} actions</h2>
      {actions.error ? <p className="notice">Can&rsquo;t reach the engine: {actions.error}</p> : null}
      {actions.data && list.length === 0 ? <p className="notice">No actions yet. Click &ldquo;Find new actions&rdquo;.</p> : null}

      <ul className="rows">
        {list.map((a) => (
          <li key={a.id}>
            <button className="row" onClick={() => setOpen(open === a.id ? null : a.id)}>
              <div className="row-main">
                <p>{a.name}</p>
                {a.description && a.description !== a.name ? <p className="muted small">{a.description}</p> : null}
              </div>
              <span className={`tag ${actionTone(a.status)}`}>{actionLabel(a.status)}</span>
            </button>
            {open === a.id ? <TryIt action={a} onDone={actions.reload} /> : null}
          </li>
        ))}
      </ul>
    </>
  );
}

function TryIt({ action, onDone }: { action: ActionDTO; onDone: () => void }) {
  const schema = action.inputSchema;
  const fields = schema.type === "object" ? Object.keys(schema.properties ?? {}) : [];
  const required = new Set(schema.type === "object" ? (schema.required ?? []) : []);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f, required.has(f) ? (SAMPLES[f] ?? "") : ""])),
  );
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResultDTO | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setRunning(true);
    setError(null);
    setResult(null);
    const inputs: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(values)) {
      if (v.trim() === "") continue;
      const prop = schema.type === "object" ? schema.properties?.[k] : undefined;
      inputs[k] = prop && (prop.type === "number" || prop.type === "integer") ? Number(v) : prop?.type === "boolean" ? v === "true" : v;
    }
    try {
      setResult(await api.run(action.key, inputs));
      onDone();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
    setRunning(false);
  }

  const status = result?.execution.status;

  return (
    <div className="panel">
      {fields.length === 0 ? <p className="muted small">No inputs needed.</p> : null}
      {fields.map((f) => (
        <label key={f}>
          {f}
          {required.has(f) ? "" : " (optional)"}
          <input value={values[f] ?? ""} onChange={(e) => setValues({ ...values, [f]: e.target.value })} />
        </label>
      ))}
      <div>
        <button className="btn primary" onClick={run} disabled={running}>
          {running ? "Running…" : "Run"}
        </button>
      </div>
      {error ? <p className="tag bad">{error}</p> : null}
      {result && status ? (
        <>
          <p className={`tag ${runTone(status)}`}>
            {runLabel(status)}
            {result.execution.error ? `: ${result.execution.error}` : ""}
          </p>
          {result.output != null ? <pre>{JSON.stringify(result.output, null, 2)}</pre> : null}
        </>
      ) : null}
    </div>
  );
}
