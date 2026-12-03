"use client";

import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { LiveTally, SavingsCharts, useStats } from "./stats";

export function Landing() {
  const { stats, error } = useStats();
  return (
    <>
      <section className="c-hero">
        <h1>The web, as tested actions for AI agents</h1>
        <p className="c-muted">
          Our agent maps websites, works out what can be done on them and tests each action live. People and AI agents then use those actions directly, in
          milliseconds, for a fraction of the compute a frontier AI model needs to click through the same pages.
        </p>
        <LiveTally stats={stats} />
        {error && !stats ? <p className="c-note bad">Live numbers are unavailable right now.</p> : null}
        <div className="c-cta">
          <Link href="/app" className="c-btn primary big">
            Try it <ArrowRight size={18} />
          </Link>
          <Link href="/app/business" className="c-btn big">
            For businesses
          </Link>
          <Link href="/app/business/directory" className="c-btn big">
            Website directory
          </Link>
        </div>
      </section>

      <section id="savings" className="c-savings">
        <h2 className="c-h2">Compute saved compared with frontier AI models</h2>
        <p className="c-muted">
          An AI model doing a website task itself reads each page, reasons and clicks, step after step. We learn each site once, then run the tested action
          directly with no AI model involved. Here is the same task priced across the leading models from OpenAI, Google, Anthropic, xAI, DeepSeek and
          Mistral.
        </p>
        {stats ? <SavingsCharts stats={stats} /> : !error ? <p className="c-note">Loading…</p> : null}
        <p style={{ marginTop: 16 }}>
          <Link href="/app/docs#compute" className="c-link">
            <BookOpen size={16} /> How we measured this
          </Link>
        </p>
      </section>
    </>
  );
}
