"use client";

import { ArrowRight, Lock } from "lucide-react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { LiquidMetal } from "@/components/nexa/liquid-metal";
import { TesseractMark } from "@/components/nexa/logo";

const NetworkBackdrop = dynamic(() => import("@/components/nexa/morph-field").then((m) => m.NetworkBackdrop), { ssr: false });

export function LoginForm({ locked }: { locked: boolean }) {
  return (
    <div className="c al-page">
      <div className="c-sky c-plain" aria-hidden />
      <NetworkBackdrop />
      <Suspense>
        <Form locked={locked} />
      </Suspense>
    </div>
  );
}

function Form({ locked }: { locked: boolean }) {
  const params = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy || locked) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, password, next: params.get("next") ?? "/admin" }),
      });
      const data = (await res.json().catch(() => ({}))) as { next?: string; error?: string };
      if (res.ok && data.next) {
        window.location.assign(data.next);
        return;
      }
      setError(data.error ?? "Couldn't sign in. Please try again.");
      setPassword("");
    } catch {
      setError("Couldn't reach the server. Please try again.");
    }
    setBusy(false);
  }

  return (
    <main className="al-wrap">
      <form className="al-card" onSubmit={submit} noValidate>
        <div className="al-brand">
          <span className="al-mark" aria-hidden>
            <TesseractMark size={18} />
          </span>
          <span>Tesseract</span>
          <span className="al-tag">Admin</span>
        </div>
        <h1 className="al-title">Sign in to the dashboard</h1>
        <p className="al-sub">For operators only. Sessions last 12 hours.</p>

        {locked ? (
          <p className="al-msg" role="alert">
            <Lock size={15} /> Admin is locked. Set ADMIN_USERNAME and ADMIN_PASSWORD (12+ characters) on the server, then reload.
          </p>
        ) : null}

        <label className="al-field">
          <span>Username</span>
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="none" spellCheck={false} required maxLength={200} disabled={locked} autoFocus />
        </label>
        <label className="al-field">
          <span>Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required maxLength={500} disabled={locked} />
        </label>

        {error ? (
          <p className="al-msg bad" role="alert">
            {error}
          </p>
        ) : null}

        <LiquidMetal type="submit" size="lg" disabled={busy || locked || !username || !password} className="al-submit">
          {busy ? "Signing in…" : "Sign in"} <ArrowRight size={18} />
        </LiquidMetal>
        <a className="al-back" href="/">
          Back to Tesseract
        </a>
      </form>
    </main>
  );
}
