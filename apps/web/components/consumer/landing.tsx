"use client";

import { ArrowRight, BadgeCheck, Bot, BookOpen, Clock, Coins, Compass, Handshake, Map as MapIcon, MousePointerClick, Network, PlugZap, Receipt, ShieldCheck, UserCheck, Zap } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo } from "react";
import { BlurIn, BlurText } from "@/components/nexa/blur-text";
import { GlassLayer } from "@/components/nexa/glass";
import { LiquidMetal } from "@/components/nexa/liquid-metal";
import { categoryName } from "./lib";
import { SavingsCharts, fmtUsd, useStats } from "./stats";

const StarScene = dynamic(() => import("@/components/nexa/star-scene").then((m) => m.StarScene), { ssr: false });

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
          <span className="c-dot" aria-hidden /> {stats ? `Web4 · ${stats.siteCount} websites mapped and tested` : "Web4 · an internet that can act"}
        </p>
        <BlurText as="h1" className="n-display" text="The web, turned into actions" gradient="AI agents can run." delay={0.1} />
        <BlurIn as="p" className="n-lede" delay={0.55}>
          An internet where people delegate outcomes, agents coordinate the work and businesses offer their services to that network. The foundation works
          today: Nexa maps websites, tests every action live and lets agents run them for a fraction of a frontier model&rsquo;s compute.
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

      {/* The 3D star is pinned behind the page; this stage leaves room for it under the hero. */}
      <StarScene />
      <div className="n-star-stage" aria-hidden />

      {/* METRICS */}
      <section className="n-metrics" aria-label="Nexa in numbers" aria-live="polite">
        <Metric value={stats ? stats.siteCount.toLocaleString() : "–"} label="websites usable right now" />
        <Metric value={stats ? stats.actionCount.toLocaleString() : "–"} label="tested actions on them" />
        <Metric value={stats ? `${fmtX(stats.savings.timesCheaper)}×` : "–"} label="cheaper than the average frontier AI model" accent />
        <Metric value={stats ? `${fmtX(stats.savings.timesFaster)}×` : "–"} label="faster per task" />
      </section>
      {error && !stats ? <p className="c-note bad">Live numbers are unavailable right now.</p> : null}

      {/* PROBLEM */}
      <section className="n-section">
        <p className="n-kicker">The problem</p>
        <BlurText as="h2" className="n-h2" inView stagger={0.04} text="The internet connects services. People still do the coordination." />
        <p className="n-sub">
          Finishing a real goal means opening several apps, moving information between accounts, comparing terms, getting approvals and checking that each step
          worked. AI can now understand the request. It still can’t reliably find trustworthy services, use unfamiliar ones, act with permission or recover when
          something goes wrong. The missing piece is the connection between human intent and coordinated action.
        </p>
        <div className="n-compare">
          <div className="n-card n-card-muted">
            <h3>
              <MousePointerClick size={18} /> Agents on the web today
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
              <li>Every action is tested live before it’s listed.</li>
              <li>Agents run it directly: no model tokens, a fraction of a second.</li>
              <li>Each result is verified, with a receipt.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="n-section">
        <p className="n-kicker">Live today</p>
        <BlurText as="h2" className="n-h2" inView stagger={0.04} text="Step one: map and test the web, so agents don’t have to." />
        <ol className="n-steps">
          <Step icon={Compass} n="01" title="Find">
            Our site agent crawls the web and public directories every day, looking for websites that allow automated agents.
          </Step>
          <Step icon={MapIcon} n="02" title="Map">
            It reads robots.txt and maps each site’s pages, search and API descriptions to see which actions are allowed.
          </Step>
          <Step icon={BadgeCheck} n="03" title="Test">
            Every action is called live, repeatedly. Only the ones that work reliably are listed.
          </Step>
          <Step icon={PlugZap} n="04" title="Serve">
            Agents and people run tested actions over MCP and a REST API. Results are verified and come with a receipt. Today these are mostly read-only actions
            on public sites, and anything that changes something asks for confirmation.
          </Step>
        </ol>
      </section>

      {/* COMPUTE */}
      <section id="savings" className="n-section">
        <p className="n-kicker">Compute saved</p>
        <BlurText as="h2" className="n-h2" inView stagger={0.04} text="The same task, for a fraction of the compute." />
        <p className="n-sub">
          Nexa measured on live tasks, compared with leading models from OpenAI, Google, Anthropic, xAI, DeepSeek and Mistral doing the same task by
          themselves.
        </p>
        <div className="n-panel">{stats ? <SavingsCharts stats={stats} /> : !error ? <p className="c-muted">Loading…</p> : null}</div>
        {stats ? (
          <p className="n-footnote">
            Average frontier model: {fmtUsd(stats.savings.avgFrontierCostUsd)} per task. Nexa: {fmtUsd(stats.executions.avgCostUsd)}. That’s{" "}
            {fmtUsd(stats.savings.savedPer1000TasksUsd)} saved per 1,000 tasks.{" "}
            <Link href="/app/docs#compute" className="c-link">
              <BookOpen size={15} /> How we measured this
            </Link>
          </p>
        ) : null}
      </section>

      {/* ROADMAP */}
      <section className="n-section">
        <p className="n-kicker">Where this goes · roadmap</p>
        <BlurText as="h2" className="n-h2" inView stagger={0.04} text="From tested actions to delegated outcomes." />
        <p className="n-sub">
          We believe the next major interface of the internet is delegation. People state a goal and set the boundaries. Agents work together across services and
          return results people can understand and verify. Three connected components make that possible. They are our roadmap, not products you can use today.
        </p>
        <div className="n-grid3">
          <Feature icon={Network} title="Agent–agent">
            Agents discover what other agents can do, hand off tasks, report progress and show evidence of results. They share reusable procedures and permitted
            context, never a customer’s credentials or private history.
          </Feature>
          <Feature icon={Receipt} title="Agent–transaction">
            An agreed plan becomes an authorized action: purchases, bookings, quote requests and orders, within spending limits and approvals. Proposed is kept
            separate from approved, and attempted from confirmed. Payments run through existing providers.
          </Feature>
          <Feature icon={UserCheck} title="Agent–human">
            People say what they want and how much to delegate, without learning MCP servers or integrations. They see the plan, approve the decisions that
            matter, and can pause or revoke authority at any time.
          </Feature>
        </div>
        <p className="n-footnote">
          Illustration of the intended future: a hardware team asks, “Get these components here before our next build, within this budget, and ask me before
          accepting substitutes.” Agents check suppliers and prepare a plan, the user approves, agents place the orders and return confirmations, and exceptions
          come back with alternatives.
        </p>
      </section>

      {/* WHY NOW */}
      <section className="n-section">
        <p className="n-kicker">Why now</p>
        <BlurText as="h2" className="n-h2" inView stagger={0.04} text="The pieces exist. The opening is connecting them." />
        <div className="n-grid3">
          <Feature icon={Handshake} title="Agents can interoperate">
            The{" "}
            <a href="https://a2a-protocol.org/v0.3.0/specification/" className="c-link" target="_blank" rel="noreferrer">
              A2A protocol
            </a>{" "}
            lets agents discover capabilities, delegate tasks and exchange results.
          </Feature>
          <Feature icon={BookOpen} title="Know-how is portable">
            The{" "}
            <a href="https://agentskills.io/home" className="c-link" target="_blank" rel="noreferrer">
              Agent Skills
            </a>{" "}
            format bundles instructions, scripts and resources so procedures can be reused.
          </Feature>
          <Feature icon={Bot} title="Tools reach the existing web">
            Browser automation such as{" "}
            <a href="https://github.com/microsoft/playwright-mcp" className="c-link" target="_blank" rel="noreferrer">
              Playwright MCP
            </a>{" "}
            lets agents operate sites that have no agent interface yet.
          </Feature>
        </div>
      </section>

      {/* FOR BUSINESSES */}
      <section className="n-section">
        <p className="n-kicker">For businesses</p>
        <BlurText as="h2" className="n-h2" inView stagger={0.04} text="Become a capability agents can work with." />
        <p className="n-sub">
          Websites and businesses become discoverable capabilities. Today that means your actions are mapped, tested and available to any agent. Next, we want to work
          with businesses to publish agent-accessible capabilities directly.
        </p>
        <div className="n-grid3">
          <Feature icon={Bot} title="Plug into any agent">
            Connect Claude and other AI assistants over MCP, or call the REST API from your own product.
          </Feature>
          <Feature icon={ShieldCheck} title="Verified, not guessed">
            Actions are listed only after passing live tests, and every result is checked before it’s returned.
          </Feature>
          <Feature icon={Coins} title="Predictable cost">
            No model tokens per task, so cost stays flat however long the page or complex the site.
          </Feature>
        </div>

        {topCategories.length ? (
          <div className="n-dir">
            <div>
              <h3>What’s in the directory</h3>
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
        <BlurText as="h2" className="n-h2" inView stagger={0.04} text="Help build an internet that can act." />
        <p className="n-sub">
          Our mission: connect people, businesses and AI agents through a trusted network where agents collaborate, transact and turn human intent into action.
          Start with the tested web today.
        </p>
        <div className="n-cta center">
          <LiquidMetal href="/app/business#connect" size="lg">
            Get an API key <ArrowRight size={18} />
          </LiquidMetal>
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
    <div className={`n-metric lg-box ${accent ? "accent" : ""}`}>
      <GlassLayer radius={20} tint={accent ? 0.08 : 0.04} bevelDepth={28} scale={90} />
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
