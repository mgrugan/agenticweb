"use client";

import Link from "next/link";
import { LiveTally, Methodology, SavingsCharts, useStats } from "@/components/consumer/stats";
import { MathDocs } from "@/components/consumer/math-docs";

export default function DocsPage() {
  const { stats, error } = useStats();
  return (
    <div className="c-doc">
      <h1 className="c-title">Documentation</h1>
      <p className="c-muted">What Tesseract does, how it learns websites, how much compute it saves, and how to connect to it.</p>
      <nav className="c-toc" aria-label="On this page">
        <a className="c-link" href="#what">What it is</a>
        <a className="c-link" href="#how">How sites are learned</a>
        <a className="c-link" href="#compute">Compute comparison</a>
        <a className="c-link" href="#math">The math</a>
        <a className="c-link" href="#connect">Connecting</a>
        <a className="c-link" href="#limits">Limits and safety</a>
      </nav>

      <h2 className="c-h2" id="what">What it is</h2>
      <p>
        Tesseract turns websites into actions that people and AI agents can use directly, such as looking up a postcode, listing public holidays or
        searching a catalogue. Each action is learned once and tested live before it is listed. After that, running it needs no AI model.
      </p>
      <LiveTally stats={stats} />

      <h2 className="c-h2" id="how">How sites are learned</h2>
      <ol className="c-steps">
        <li>
          <b>Find.</b> Our site agent reads public API directories, open-data portals and the official MCP server registry, and crawls the web, following
          links from site to site, looking for sites that publish a machine-readable description (OpenAPI, MCP, AI plugin manifests or a search box).
        </li>
        <li>
          <b>Map.</b> For each site it reads robots.txt, crawls a few pages, and records the forms, search and API documentation it finds.
        </li>
        <li>
          <b>Plan.</b> It keeps actions that read information, need no login and don&rsquo;t require guessing an account or record number.
        </li>
        <li>
          <b>Test.</b> Each action is called live three times and must return the same kind of answer each time. On the server it is tested again (five live
          calls) before it is published.
        </li>
        <li>
          <b>Save.</b> What was learned is saved as a skill file, one per site, and published to the{" "}
          <Link href="/app/business/directory" className="c-link">
            website directory
          </Link>
          .
        </li>
      </ol>

      <h2 className="c-h2" id="compute">Compute comparison</h2>
      <p className="c-muted">
        The same question, answered with Tesseract and by a model on its own with web search, from the live test on this site. One model is measured; the others are estimated from that run. Hover or tap a bar for details.
      </p>
      {stats ? (
        <>
          <SavingsCharts stats={stats} />
          <h3 className="c-h3">How the numbers are calculated</h3>
          <Methodology stats={stats} />
        </>
      ) : error ? (
        <p className="c-note bad">The comparison is unavailable right now.</p>
      ) : (
        <p className="c-note">Loading…</p>
      )}

      <h2 className="c-h2" id="math">The math</h2>
      <MathDocs />

      <h2 className="c-h2" id="connect">Connecting</h2>
      <p>
        <b>People</b> can use any action in the{" "}
        <Link href="/app" className="c-link">
          app
        </Link>
        : search, fill in a couple of details, and get a checked result.
      </p>
      <p>
        <b>Companies and developers</b> can get an API key on the{" "}
        <Link href="/app/business#connect" className="c-link">
          businesses page
        </Link>{" "}
        and connect over MCP (for Claude and other AI assistants) or the REST API. The full API reference is at{" "}
        <a href="/docs" className="c-link">
          /docs
        </a>
        .
      </p>

      <h2 className="c-h2" id="limits">Limits and safety</h2>
      <ul className="c-steps">
        <li>Only actions that read information are learned automatically. Nothing is bought, changed or deleted on any site.</li>
        <li>The agent obeys robots.txt, sends one request at a time per site with a pause between requests, and identifies itself as ActionEngineBot.</li>
        <li>It does not get around bot protection: no stealth browsers, CAPTCHA solving or IP rotation. Sites that block agents are skipped.</li>
        <li>Sites that need a login are not supported yet. That is the next step, using each person&rsquo;s own account.</li>
      </ul>
    </div>
  );
}
