"use client";

import { ArrowRight, BadgeCheck, Bot, BookOpen, Clock, Coins, Compass, Map as MapIcon, MousePointerClick, PlugZap, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { OrbitHero } from "@/components/nexa/orbit-hero";
import { categoryName } from "./lib";
import { SavingsCharts, fmtUsd, useStats } from "./stats";

const fmtX = (v: number) => (v >= 100 ? Math.round(v).toLocaleString() : v.toFixed(1));

export function Landing() {
  const { stats, error } = useStats();

  const topCategories = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of stats?.sites ?? []) m.set(s.category, (m.get(s.category) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [stats]);

  return (
    <>
      {/* HERO */}
      <section className="n-hero">
        <p className="n-eyebrow">
          <span className="c-dot" aria-hidden /> {stats ? `Live · ${stats.siteCount} websites mapped and tested` : "Live"}
        </p>
        <h1 className="n-display">
          The web, turned into actions <span className="n-grad">AI agents can run.</span>
        </h1>
        <p className="n-lede">
          Nexa maps websites, learns what can be done on them and tests every action live. Agents then call those actions directly, in milliseconds, using a
          fraction of the compute a frontier AI model burns clicking through pages.
        </p>
        <div className="n-cta">
          <Link href="/app" className="c-btn primary big">
            Try Nexa <ArrowRight size={18} />
          </Link>
          <Link href="/app/business" className="c-btn big ghost">
            For businesses
          </Link>
        </div>
      </section>

      <div className="n-orbit-wrap">
        <OrbitHero />
      </div>

      {/* METRICS */}
      <section className="n-metrics" aria-label="Nexa in numbers" aria-live="polite">
        <Metric value={stats ? stats.siteCount.toLocaleString() : "–"} label="websites usable right now" />
        <Metric value={stats ? stats.actionCount.toLocaleString() : "–"} label="tested actions on them" />
        <Metric value={stats ? `${fmtX(stats.savings.timesCheaper)}×` : "–"} label="cheaper than the average frontier AI model" accent />
        <Metric value={stats ? `${fmtX(stats.savings.timesFaster)}×` : "–"} label="faster per task" />
      </section>
      {error && !stats ? <p className="c-note bad">Live numbers are unavailable right now.</p> : null}

      {/* PROBLEM / APPROACH */}
      <section className="n-section">
        <p className="n-kicker">Why Nexa</p>
        <h2 className="n-h2">AI agents are re-learning the web on every single task.</h2>
        <div className="n-compare">
          <div className="n-card n-card-muted">
            <h3>
              <MousePointerClick size={18} /> Today
            </h3>
            <ul>
              <li>An AI model reads each page, reasons and clicks, step after step.</li>
              <li>Around 100,000 tokens and close to a minute for a short task.</li>
              <li>Results vary run to run, and nothing is checked.</li>
              <li>The same work is repeated for every user, every time.</li>
            </ul>
          </div>
          <div className="n-card n-card-glow">
            <h3>
              <Zap size={18} /> With Nexa
            </h3>
            <ul>
              <li>Each site is mapped and its actions learned once.</li>
              <li>Every action is tested live before it&rsquo;s listed.</li>
              <li>Agents run it directly: no model tokens, a fraction of a second.</li>
              <li>Each result is verified, with a receipt.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="n-section">
        <p className="n-kicker">How it works</p>
        <h2 className="n-h2">An agent that maps the web, so other agents don&rsquo;t have to.</h2>
        <ol className="n-steps">
          <Step icon={Compass} n="01" title="Find">
            Our site agent crawls the web and public directories every day, looking for websites that allow automated agents.
          </Step>
          <Step icon={MapIcon} n="02" title="Map">
            It reads robots.txt and maps each site&rsquo;s pages, search and API descriptions to see what can be done there.
          </Step>
          <Step icon={BadgeCheck} n="03" title="Test">
            Every possible action is called live, repeatedly. Only the ones that work reliably are kept.
          </Step>
          <Step icon={PlugZap} n="04" title="Serve">
            Tested actions are published to people, apps and AI agents over MCP and a REST API, and kept healthy as sites change.
          </Step>
        </ol>
      </section>

      {/* COMPUTE */}
      <section id="savings" className="n-section">
        <p className="n-kicker">Compute saved</p>
        <h2 className="n-h2">The same task, for a fraction of the compute.</h2>
        <p className="n-sub">
          Nexa measured on live tasks, compared with leading models from OpenAI, Google, Anthropic, xAI, DeepSeek and Mistral doing the same task by
          themselves.
        </p>
        <div className="n-panel">{stats ? <SavingsCharts stats={stats} /> : !error ? <p className="c-muted">Loading…</p> : null}</div>
        {stats ? (
          <p className="n-footnote">
            Average frontier model: {fmtUsd(stats.savings.avgFrontierCostUsd)} per task. Nexa: {fmtUsd(stats.executions.avgCostUsd)}. That&rsquo;s{" "}
            {fmtUsd(stats.savings.savedPer1000TasksUsd)} saved per 1,000 tasks.{" "}
            <Link href="/app/docs#compute" className="c-link">
              <BookOpen size={15} /> How we measured this
            </Link>
          </p>
        ) : null}
      </section>

      {/* FOR BUSINESSES */}
      <section className="n-section">
        <p className="n-kicker">For businesses</p>
        <h2 className="n-h2">One key. Every tested website. Any agent.</h2>
        <div className="n-grid3">
          <Feature icon={Bot} title="Plug into any agent">
            Connect Claude and other AI assistants over MCP, or call the REST API from your own product.
          </Feature>
          <Feature icon={ShieldCheck} title="Verified, not guessed">
            Actions are listed only after passing live tests, and every result is checked before it&rsquo;s returned.
          </Feature>
          <Feature icon={Coins} title="Predictable cost">
            No model tokens per task, so cost stays flat however long the page or complex the site.
          </Feature>
        </div>

        {topCategories.length ? (
          <div className="n-dir">
            <div>
              <h3>What&rsquo;s in the directory</h3>
              <p className="c-muted">Grows every day as the site agent learns new websites.</p>
            </div>
            <div className="c-chips">
              {topCategories.map(([cat, n]) => (
                <Link key={cat} href="/app/business/directory" className="c-chip">
                  {categoryName(cat)} <span className="n-chip-n">{n}</span>
                </Link>
              ))}
            </div>
            <Link href="/app/business/directory" className="c-link">
              Browse all {stats?.siteCount} websites <ArrowRight size={16} />
            </Link>
          </div>
        ) : null}
      </section>

      {/* CLOSING CTA */}
      <section className="n-closing">
        <Clock size={22} aria-hidden />
        <h2 className="n-h2">Give your agents the web, already tested.</h2>
        <div className="n-cta center">
          <Link href="/app/business#connect" className="c-btn primary big">
            Get an API key <ArrowRight size={18} />
          </Link>
          <Link href="/app/docs" className="c-btn big ghost">
            Read the docs
          </Link>
        </div>
      </section>
    </>
  );
}

function Metric({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div className={`n-metric ${accent ? "accent" : ""}`}>
      <span className="n-metric-value">{value}</span>
      <span className="n-metric-label">{label}</span>
    </div>
  );
}

function Step({ icon: Icon, n, title, children }: { icon: typeof MapIcon; n: string; title: string; children: React.ReactNode }) {
  return (
    <li className="n-step">
      <span className="n-step-top">
        <Icon size={20} aria-hidden />
        <span className="n-step-n">{n}</span>
      </span>
      <b>{title}</b>
      <span className="c-muted">{children}</span>
    </li>
  );
}

function Feature({ icon: Icon, title, children }: { icon: typeof MapIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="n-card">
      <Icon size={20} className="n-feature-icon" aria-hidden />
      <b>{title}</b>
      <p className="c-muted">{children}</p>
    </div>
  );
}
