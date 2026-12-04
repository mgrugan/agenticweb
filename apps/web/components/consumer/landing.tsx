"use client";

import { ArrowRight, BookOpen } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useMemo, useRef, type ReactNode } from "react";
import { BlurIn, BlurText } from "@/components/nexa/blur-text";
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

const DEMO = [
  { site: "Open-Meteo", what: "Find Lisbon on the map", tool: "places.open_meteo_places_place.get" },
  { site: "MET Norway", what: "Get the forecast there", tool: "travel.met_norway_weather_forecast.get" },
  { site: "OpenHolidays", what: "Check Portugal's public holidays", tool: "travel.openholidays_holidays.list" },
  { site: "Frankfurter", what: "Today's exchange rate to euros", tool: "finance.frankfurter_currency_rates.get" },
];

const GOALS = ["Plan a weekend in Lisbon", "Is the London Tube running right now?", "When is the best time to run my dishwasher in SW1A?", "What's on TV tonight?", "Convert 250 USD to JPY"];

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

      {/* HERO · a tesseract of connected agents */}
      <section className="m-sec m-hero" data-morph="tesseract" data-place="center" data-y="-0.16" data-scale="0.95">
        <BlurText as="h1" className="n-display" text="A web that" gradient="can act." delay={0.1} />
        <BlurIn as="p" className="n-lede" delay={0.55}>
          Web4 is a web where AI agents act on your behalf. Tesseract is building its foundation: it maps websites, tests every action live and serves them to agents. That part works today.
        </BlurIn>
        <BlurIn className="n-cta" delay={0.75}>
          <LiquidMetal href="/app" size="lg">
            Try Tesseract <ArrowRight size={18} />
          </LiquidMetal>
          <LiquidMetal href="/app/business" size="lg">
            For businesses
          </LiquidMetal>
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

      {/* SEE IT WORK · one sentence, four websites, one answer */}
      <section id="demo" className="m-sec m-left" data-morph="ring" data-place="right" data-scale="0.8">
        <div className="m-copy m-copy-wide">
          <Head kicker="See it work" h2="One sentence. Four websites. One answer." />
          <p className="n-sub">
            You give a goal. An agent connected to Tesseract picks tested actions on real websites, chains them together and hands back the answer. No forms,
            no tabs, no copying between sites.
          </p>
          <div className="m-panel m-demo">
            <p className="m-demo-ask">&ldquo;Plan a weekend in Lisbon&rdquo;</p>
            <ol className="m-demo-steps">
              {DEMO.map((d) => (
                <li key={d.tool}>
                  <span className="m-demo-site">{d.site}</span>
                  <span>{d.what}</span>
                  <code>{d.tool}</code>
                </li>
              ))}
            </ol>
            <p className="m-demo-out">→ Forecast for each day, any public holidays that close shops, and what your money is worth there.</p>
          </div>
          <div className="c-chips m-demo-chips">
            {GOALS.map((g) => (
              <Link key={g} href={`/app?goal=${encodeURIComponent(g)}`} className="c-chip">
                {g}
              </Link>
            ))}
          </div>
          <p className="n-footnote">
            Every step above is a tool your own agent gets when you connect it over MCP.{" "}
            <Link href="/app/business#connect" className="c-link">
              Connect Claude or any agent <ArrowRight size={15} />
            </Link>
          </p>
        </div>
      </section>

      {/* LIVE TODAY · helix with floating stats */}
      <section className="m-sec m-center m-tall" data-morph="helix" data-place="center">
        <div className="m-copy m-copy-center">
          <Head kicker="Working today" h2="Map and test the web once." />
          <p className="n-sub">Tesseract does the slow work in advance, so agents don&rsquo;t have to read and guess page by page.</p>
        </div>
        <div className="m-helix" aria-live="polite">
          <div className="m-helix-side">
            <Float side={-1} depth={0.8}>
              <Metric value={stats ? stats.siteCount.toLocaleString() : "–"} label="websites usable · updated daily" />
            </Float>
            <Float side={-1} depth={0.8}>
              <Metric value={stats ? stats.actionCount.toLocaleString() : "–"} label="tested actions on them" />
            </Float>
          </div>
          <div className="m-helix-gap" aria-hidden />
          <div className="m-helix-side">
            <Float side={1} depth={0.8}>
              <Metric value={stats ? `${fmtX(stats.savings.timesCheaper)}×` : "–"} label="cheaper than the average frontier AI model" accent />
            </Float>
            <Float side={1} depth={0.8}>
              <Metric value={stats ? `${fmtX(stats.savings.timesFaster)}×` : "–"} label="faster per task" />
            </Float>
          </div>
        </div>
        {error && !stats ? <p className="c-note bad">The numbers are unavailable right now.</p> : null}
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
              Average frontier model: {fmtUsd(stats.savings.avgFrontierCostUsd)} per task. Tesseract: {fmtUsd(stats.executions.avgCostUsd)}. That&rsquo;s{" "}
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
      <section id="roadmap" className="m-sec m-center m-tall" data-morph="galaxy" data-place="center">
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

      {/* CLOSING · back to the tesseract */}
      <section className="m-sec m-center m-closing" data-morph="tesseract" data-place="center">
        <div className="m-copy m-copy-center">
          <Head kicker="Start now" h2="Build an internet that can act." />
          <p className="n-sub">Start with the tested web today. Get a key and run your first action.</p>
          <div className="n-cta center">
            <LiquidMetal href="/app/business#connect" size="lg">
              Get an API key <ArrowRight size={18} />
            </LiquidMetal>
            <LiquidMetal href="/app/docs" size="lg">
              Read the docs
            </LiquidMetal>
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

/**
 * A card that floats in 3D beside the helix: angled towards the centre, drifting past at its own
 * depth as you scroll (nearer cards move faster), then turning flat as it settles.
 */
function Float({ side, depth, children }: { side: -1 | 1; depth: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 22, mass: 0.6 });
  const y = useTransform(p, [0, 1], [160 * depth, -160 * depth]);
  const rotateY = useTransform(p, [0, 0.5, 1], [side * -38, side * -22, side * -6]);
  const rotateX = useTransform(p, [0, 0.5, 1], [14, 4, -10]);
  const rotateZ = useTransform(p, [0, 1], [side * -4, side * 3]);
  const z = useTransform(p, [0, 0.5, 1], [-120 * depth, 40 * depth, -60 * depth]);
  const opacity = useTransform(p, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  return (
    <motion.div ref={ref} className="m-float" style={{ y, rotateY, rotateX, rotateZ, z, opacity }}>
      {children}
    </motion.div>
  );
}

function Metric({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div className={`n-metric m-metric ${accent ? "accent" : ""}`}>
      <span className="n-metric-value">{value}</span>
      <span className="n-metric-label">{label}</span>
    </div>
  );
}
