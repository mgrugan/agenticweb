"use client";

import { ArrowRight, BookOpen } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo } from "react";
import { BlurIn, BlurText } from "@/components/nexa/blur-text";
import { GlassLayer } from "@/components/nexa/glass";
import { LiquidMetal } from "@/components/nexa/liquid-metal";
import { categoryName } from "./lib";
import { SavingsCharts, fmtUsd, useStats } from "./stats";

/** The pinned particle field; each section below picks the shape it morphs into with data-morph. */
const MorphField = dynamic(() => import("@/components/nexa/morph-field").then((m) => m.MorphField), { ssr: false });

const fmtX = (v: number) => (v >= 100 ? Math.round(v).toLocaleString() : v.toFixed(1));

const STEPS = [
  { title: "Find", text: "A daily crawl finds websites that allow automated agents." },
  { title: "Map", text: "It reads robots.txt, pages, search and API descriptions to see what is allowed." },
  { title: "Test", text: "Every action runs live, repeatedly. Only the reliable ones are listed." },
  { title: "Serve", text: "Run tested actions over MCP and REST. Mostly read-only; changes ask first." },
];

const ROADMAP = [
  { title: "Agent–agent", text: "Agents find each other, hand off tasks and show evidence, without sharing credentials or private history." },
  { title: "Agent–transaction", text: "Approved plans become actions like bookings and orders, within spending limits. Payments use existing providers." },
  { title: "Agent–human", text: "People see the plan, approve what matters, and can pause or revoke authority at any time." },
];

const WHY_NOW = [
  { title: "A2A protocol", href: "https://a2a-protocol.org/v0.3.0/specification/", text: "Agents discover each other's capabilities, delegate tasks and exchange results." },
  { title: "Agent Skills", href: "https://agentskills.io/home", text: "Instructions, scripts and resources bundle into procedures that can be reused." },
  { title: "Playwright MCP", href: "https://github.com/microsoft/playwright-mcp", text: "Browser tools let agents operate sites that have no agent interface yet." },
];

const BUSINESS = [
  { title: "Plug into any agent", text: "Connect Claude and other assistants over MCP, or call the REST API." },
  { title: "Verified, not guessed", text: "Actions are listed only after passing live tests, and results are checked." },
  { title: "Predictable cost", text: "No model tokens per task, so cost stays flat on any site." },
];

export function Landing() {
  const { stats, error } = useStats();

  const topCategories = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of stats?.sites ?? []) m.set(s.category, (m.get(s.category) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [stats]);

  return (
    <div className="m-page">
      <MorphField />

      {/* HERO · ring */}
      <section className="m-sec m-hero" data-morph="ring" data-place="center">
        <p className="n-eyebrow">
          <span className="c-dot" aria-hidden /> {stats ? `Web4 · ${stats.siteCount} websites mapped and tested` : "Web4 · an internet that can act"}
        </p>
        <BlurText as="h1" className="n-display" text="The web, turned into actions" gradient="AI agents can run." delay={0.1} />
        <BlurIn as="p" className="n-lede" delay={0.55}>
          Nexa maps websites, tests every action live and serves them to agents. The foundation works today.
        </BlurIn>
        <BlurIn className="n-cta" delay={0.75}>
          <LiquidMetal href="/app" size="lg">
            Try Nexa <ArrowRight size={18} />
          </LiquidMetal>
          <Link href="/app/business" className="c-btn big ghost lg-btn">
            <GlassLayer tint={0.04} bevelDepth={22} />
            <span className="lg-content">For businesses</span>
          </Link>
        </BlurIn>
      </section>

      {/* PROBLEM · scattered clusters */}
      <section className="m-sec m-left" data-morph="scatter" data-place="right" data-scale="0.85">
        <div className="m-copy">
          <Head kicker="The problem" h2="Isolated services. People in the middle." />
          <p className="n-sub">
            Finishing one goal means several apps, accounts and approvals. AI understands the request, but it still can&rsquo;t reliably find, use and check
            unfamiliar services.
          </p>
          <p className="m-bridge">So we started with the web itself.</p>
        </div>
      </section>

      {/* LIVE TODAY · helix with floating stats */}
      <section className="m-sec m-center m-tall" data-morph="helix" data-place="center">
        <div className="m-copy m-copy-center">
          <Head kicker="Live today" h2="Map and test the web once." />
          <p className="n-sub">Nexa does the slow work in advance, so agents don&rsquo;t have to read and guess page by page.</p>
        </div>
        <div className="m-helix" aria-live="polite">
          <div className="m-helix-side">
            <Metric value={stats ? stats.siteCount.toLocaleString() : "–"} label="websites usable right now" />
            <Metric value={stats ? stats.actionCount.toLocaleString() : "–"} label="tested actions on them" />
          </div>
          <div className="m-helix-gap" aria-hidden />
          <div className="m-helix-side">
            <Metric value={stats ? `${fmtX(stats.savings.timesCheaper)}×` : "–"} label="cheaper than the average frontier AI model" accent />
            <Metric value={stats ? `${fmtX(stats.savings.timesFaster)}×` : "–"} label="faster per task" />
          </div>
        </div>
        {error && !stats ? <p className="c-note bad">Live numbers are unavailable right now.</p> : null}
        <ol className="m-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="m-step-n">0{i + 1}</span>
              <b>{s.title}</b>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
        <p className="m-bridge m-bridge-center">Tested once, run cheaply.</p>
      </section>

      {/* COMPUTE · funnel */}
      <section id="savings" className="m-sec m-left" data-morph="funnel" data-place="right" data-scale="0.9">
        <div className="m-copy m-copy-wide">
          <Head kicker="Compute saved" h2="The same task, a fraction of the compute." />
          <p className="n-sub">
            Measured on live tasks against leading frontier models doing the same work alone. Running a tested action spends no model tokens.
          </p>
          <div className="m-panel">{stats ? <SavingsCharts stats={stats} /> : !error ? <p className="c-muted">Loading…</p> : null}</div>
          {stats ? (
            <p className="n-footnote">
              Average frontier model: {fmtUsd(stats.savings.avgFrontierCostUsd)} per task. Nexa: {fmtUsd(stats.executions.avgCostUsd)}. That&rsquo;s{" "}
              {fmtUsd(stats.savings.savedPer1000TasksUsd)} saved per 1,000 tasks.{" "}
              <Link href="/app/docs#compute" className="c-link">
                <BookOpen size={15} /> How we measured this
              </Link>
            </p>
          ) : null}
          <p className="m-bridge">Next: what this makes possible.</p>
        </div>
      </section>

      {/* ROADMAP · galaxy */}
      <section className="m-sec m-center m-tall" data-morph="galaxy" data-place="center">
        <div className="m-copy m-copy-center">
          <Head kicker="Roadmap, not live" h2="From tested actions to delegated outcomes." />
          <p className="n-sub">
            People set a goal and limits. Agents coordinate across services and return results people can verify. These three parts are our roadmap, not
            products available today.
          </p>
        </div>
        <div className="m-spacer" aria-hidden />
        <Items items={ROADMAP} />
        <p className="m-bridge m-bridge-center">The pieces to build it already exist.</p>
      </section>

      {/* WHY NOW · horizon */}
      <section className="m-sec m-left m-top" data-morph="wave" data-place="center">
        <div className="m-copy">
          <Head kicker="Why now" h2="The pieces exist. Few connect them." />
        </div>
        <Items items={WHY_NOW} />
        <p className="m-bridge">That makes capabilities worth offering.</p>
      </section>

      {/* FOR BUSINESSES · black hole */}
      <section className="m-sec m-center m-tall" data-morph="blackhole" data-place="center" data-scale="1.1">
        <div className="m-copy m-copy-center">
          <Head kicker="For businesses" h2="Become a capability agents can use." />
          <p className="n-sub">
            Today your actions are mapped, tested and open to any agent. Next, we want to publish agent-ready capabilities with businesses directly.
          </p>
        </div>
        <div className="m-spacer" aria-hidden />
        <Items items={BUSINESS} />
        {topCategories.length ? (
          <div className="m-dir">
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
        <p className="m-bridge m-bridge-center">Back to where it started.</p>
      </section>

      {/* CLOSING · the ring again */}
      <section className="m-sec m-center m-closing" data-morph="ring" data-place="center">
        <div className="m-copy m-copy-center">
          <Head kicker="Start now" h2="Build an internet that can act." />
          <p className="n-sub">Start with the tested web today. Get a key and run your first action.</p>
          <div className="n-cta center">
            <LiquidMetal href="/app/business#connect" size="lg">
              Get an API key <ArrowRight size={18} />
            </LiquidMetal>
            <Link href="/app/docs" className="c-btn big ghost lg-btn">
              <GlassLayer tint={0.04} bevelDepth={22} />
              <span className="lg-content">Read the docs</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Head({ kicker, h2 }: { kicker: string; h2: string }) {
  return (
    <>
      <p className="n-kicker">{kicker}</p>
      <BlurText as="h2" className="n-h2" inView stagger={0.04} text={h2} />
    </>
  );
}

function Items({ items }: { items: { title: string; text: string; href?: string }[] }) {
  return (
    <ul className="m-items">
      {items.map((it) => (
        <li key={it.title}>
          <b>
            {it.href ? (
              <a href={it.href} target="_blank" rel="noreferrer" className="c-link">
                {it.title}
              </a>
            ) : (
              it.title
            )}
          </b>
          <span>{it.text}</span>
        </li>
      ))}
    </ul>
  );
}

function Metric({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div className={`n-metric m-metric lg-box ${accent ? "accent" : ""}`}>
      <GlassLayer radius={18} tint={accent ? 0.06 : 0.03} bevelDepth={24} scale={80} />
      <span className="n-metric-value">{value}</span>
      <span className="n-metric-label">{label}</span>
    </div>
  );
}
