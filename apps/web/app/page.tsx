"use client";

import type { ApprovalDTO } from "@iae/shared-types";
import { useState } from "react";
import { api, runLabel, runTone, timeAgo, useData } from "@/lib/api";

type Approval = ApprovalDTO & { subject?: "execution" | "workflow_publish" };

export default function Overview() {
  const stats = useData(api.stats, 10_000);
  const runs = useData(api.runs, 5_000);
  const approvals = useData(() => api.approvals() as Promise<{ items: Approval[] }>, 5_000);
  const [busy, setBusy] = useState<string | null>(null);

  const t = stats.data?.totals;
  const rate = t?.verifiedSuccessRate;

  async function decide(id: string, choice: "approve" | "reject") {
    setBusy(id);
    await api.decide(id, choice).catch(() => undefined);
    setBusy(null);
    approvals.reload();
    stats.reload();
  }

  return (
    <>
      <h1>Overview</h1>
      <p className="lead">
        This engine turns websites and APIs into actions an AI agent can run, like &ldquo;track an order&rdquo;. Each action is
        tested before it&rsquo;s published, every run is checked, and broken actions are repaired automatically.
      </p>

      {stats.error ? <p className="notice" style={{ marginTop: 32 }}>Can&rsquo;t reach the engine: {stats.error}</p> : null}

      <div className="stats">
        <div className="stat">
          <b>{t ? t.verifiedActions : "–"}</b>
          <span>Actions ready</span>
        </div>
        <div className="stat">
          <b>{t ? t.totalExecutions : "–"}</b>
          <span>Runs</span>
        </div>
        <div className="stat">
          <b>{rate == null ? "–" : `${Math.round(rate * 100)}%`}</b>
          <span>Succeeded</span>
        </div>
      </div>

      {approvals.data && approvals.data.items.length > 0 ? (
        <>
          <h2>Needs your OK</h2>
          <ul className="rows">
            {approvals.data.items.map((a) => (
              <li key={a.id} className="row">
                <div className="row-main">
                  <p>{a.subject === "workflow_publish" ? `A repaired version of ${a.actionKey} is ready` : `${a.actionKey} wants to run`}</p>
                  <p className="muted small">{timeAgo(a.requestedAt)}</p>
                </div>
                <div className="btns">
                  <button className="btn" disabled={busy === a.id} onClick={() => decide(a.id, "reject")}>
                    Reject
                  </button>
                  <button className="btn primary" disabled={busy === a.id} onClick={() => decide(a.id, "approve")}>
                    Approve
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <h2>Recent runs</h2>
      {runs.data && runs.data.items.length === 0 ? (
        <p className="notice">No runs yet. Go to Actions and run one.</p>
      ) : (
        <ul className="rows">
          {(runs.data?.items ?? []).map((r) => (
            <li key={r.id} className="row">
              <div className="row-main">
                <p>{r.actionKey}</p>
                <p className="muted small">{timeAgo(r.createdAt)}</p>
              </div>
              <span className={`tag ${runTone(r.status)}`}>{runLabel(r.status)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
