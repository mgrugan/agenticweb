"use client";

import { ArrowRight, BadgeCheck, Bot, Gauge, ListChecks } from "lucide-react";
import Link from "next/link";
import { BlurText } from "@/components/nexa/blur-text";
import { LiquidMetal } from "@/components/nexa/liquid-metal";
import { LiveTally, fmtUsd, useStats } from "./stats";

export function BusinessLanding() {
  const { stats, error } = useStats();
  return (
    <>
      <section className="c-hero">
        <BlurText as="h1" text="Give your agents the web," gradient="already tested." />
        <p className="c-muted">
          We map websites and test every action live. Your product or agent calls them over MCP or REST, with no AI model clicking through pages.
        </p>
        <LiveTally stats={stats} />
        {error && !stats ? <p className="c-note bad">The numbers are unavailable right now.</p> : null}
        <div className="c-cta">
          <LiquidMetal href="/app/business/directory" size="lg">
            See which websites <ArrowRight size={18} />
          </LiquidMetal>
          <LiquidMetal href="#connect" size="lg">
            Get an API key
          </LiquidMetal>
        </div>
      </section>

      <h2 className="c-h2">What you get today</h2>
      <ul className="c-features">
        <li>
          <ListChecks size={20} />
          <span>
            <b>A growing directory of usable websites</b>
            <span className="c-muted">Search it, then call any action by name. New sites are added as our agent learns them.</span>
          </span>
        </li>
        <li>
          <BadgeCheck size={20} />
          <span>
            <b>Tested and verified</b>
            <span className="c-muted">Actions are listed only after passing repeated live tests, and every result is checked before it&rsquo;s returned.</span>
          </span>
        </li>
        <li>
          <Gauge size={20} />
          <span>
            <b>A fraction of the compute</b>
            <span className="c-muted">
              {stats
                ? `About ${Math.round(stats.savings.timesCheaper).toLocaleString()}× cheaper per question than the average AI model on its own in our live test: ${fmtUsd(stats.comparison.find((c) => c.kind === "engine")?.costUsd ?? 0)} instead of ${fmtUsd(stats.savings.avgFrontierCostUsd)}.`
                : "Tested actions run directly, with no AI model in the loop."}{" "}
              <Link href="/#savings" className="c-link">
                See the comparison
              </Link>
            </span>
          </span>
        </li>
        <li>
          <Bot size={20} />
          <span>
            <b>Works with any agent</b>
            <span className="c-muted">Connect Claude, your own agent or your backend over MCP or REST with one API key.</span>
          </span>
        </li>
      </ul>

      <h2 className="c-h2">Where this is going</h2>
      <p className="c-muted">
        Next: publishing capabilities with businesses directly, and agents that transact with permission and limits. This is roadmap, not available yet.
      </p>
    </>
  );
}
