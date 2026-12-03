"use client";

import { ArrowRight, BadgeCheck, Bot, Gauge, ListChecks } from "lucide-react";
import Link from "next/link";
import { LiveTally, fmtUsd, useStats } from "./stats";

export function BusinessLanding() {
  const { stats, error } = useStats();
  return (
    <>
      <section className="c-hero">
        <h1>Give your AI agents the web, already tested</h1>
        <p className="c-muted">
          Our agent maps websites and learns the actions you can take on them. Every action is tested live before it&rsquo;s listed. Your product calls them over
          MCP or a REST API in milliseconds, without paying an AI model to click through pages.
        </p>
        <LiveTally stats={stats} />
        {error && !stats ? <p className="c-note bad">Live numbers are unavailable right now.</p> : null}
        <div className="c-cta">
          <Link href="/app/business/directory" className="c-btn primary big">
            See which websites <ArrowRight size={18} />
          </Link>
          <a href="#connect" className="c-btn big">
            Get an API key
          </a>
        </div>
      </section>

      <h2 className="c-h2">What you get</h2>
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
                ? `About ${Math.round(stats.savings.timesCheaper).toLocaleString()}× cheaper per task than an agent running ${stats.savings.vsModel}: ${fmtUsd(stats.executions.avgCostUsd)} instead of ${fmtUsd(stats.comparison.find((c) => c.id === "claude-opus-5-5")?.costUsd ?? 0)}.`
                : "Tested actions run directly, with no AI model in the loop."}{" "}
              <Link href="/app#savings" className="c-link">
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
    </>
  );
}
