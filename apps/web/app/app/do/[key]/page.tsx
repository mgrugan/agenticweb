"use client";

import type { ActionDTO, ExecutionResultDTO } from "@iae/shared-types";
import { ArrowLeft, CheckCircle2, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { coerce, consumerApi, fieldsOf, outcomeOf, siteName } from "@/components/consumer/lib";
import { FieldInput } from "@/components/consumer/field-input";
import { Readable } from "@/components/consumer/readable";
import { useStats } from "@/components/consumer/stats";
import { ThinkingOrb } from "@/components/nexa/thinking-orb";
import { LiquidMetal } from "@/components/nexa/liquid-metal";

export default function DoAction({ params }: { params: Promise<{ key: string }> }) {
  const { key } = use(params);
  const [action, setAction] = useState<ActionDTO | null>(null);
  const { stats } = useStats();
  const site = (slug: string) => stats?.siteNames[slug] ?? siteName(slug);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [confirming, setConfirming] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResultDTO | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    consumerApi.get(decodeURIComponent(key)).then(setAction, (e: Error) => setLoadError(e.message));
  }, [key]);

  if (loadError) return <Back>{<p className="c-note bad">We couldn&rsquo;t load this. {loadError}</p>}</Back>;
  if (!action) return <Back>{<p className="c-muted">Loading…</p>}</Back>;

  const fields = fieldsOf(action);
  const changesSomething = action.sideEffect !== "read";
  const missing = fields.filter((f) => f.required && !(values[f.name] ?? "").trim());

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
    <Back>
      <h1 className="c-title">{action.name}</h1>
      <p className="c-muted">
        on {site(action.serviceSlug)}
        {action.description && action.description !== action.name ? ` · ${action.description}` : ""}
      </p>

      <form
        className="c-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (missing.length) return;
          if (changesSomething) setConfirming(true);
          else void go();
        }}
      >
        {fields.length === 0 ? <p className="c-muted">Nothing to fill in. Just press the button.</p> : null}
        {fields.map((f) => (
          <FieldInput key={f.name} field={f} value={values[f.name] ?? ""} onChange={(v) => setValues({ ...values, [f.name]: v })} />
        ))}

        {confirming ? (
          <div className="c-confirm">
            <p>
              <b>Please confirm.</b> This will {action.name.charAt(0).toLowerCase() + action.name.slice(1)} on {site(action.serviceSlug)}.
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
          <LiquidMetal type="submit" size="lg" disabled={running || missing.length > 0}>
            {running ? "Working on it…" : "Do it"}
          </LiquidMetal>
        )}
      </form>

      {running ? <ThinkingOrb detail={`Running a tested action on ${site(action.serviceSlug)}`} /> : null}

      {error ? <p className="c-note bad">{error}</p> : null}

      {result && outcome ? (
        <section className={`c-result ${outcome.tone}`} aria-live="polite">
          <div className="c-result-head">
            {outcome.tone === "good" ? <CheckCircle2 size={22} /> : outcome.tone === "bad" ? <XCircle size={22} /> : <Clock size={22} />}
            <div>
              <p className="c-result-title">{outcome.title}</p>
              {outcome.detail ? <p className="c-muted">{outcome.detail}</p> : null}
            </div>
          </div>
          {result.execution.status === "VERIFIED_SUCCESS" && result.output != null ? (
            <div className="c-result-body">
              <Readable value={result.output} />
            </div>
          ) : null}
        </section>
      ) : null}
    </Back>
  );
}

function Back({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Link href="/app" className="c-back">
        <ArrowLeft size={16} /> Back
      </Link>
      {children}
    </>
  );
}
