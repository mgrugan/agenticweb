"use client";

import type { ActionDTO } from "@iae/shared-types";
import { ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categoryName, consumerApi, siteName, visibleActions } from "@/components/consumer/lib";
import { useStats } from "@/components/consumer/stats";

export default function ConsumerHome() {
  const [all, setAll] = useState<ActionDTO[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ActionDTO[] | null>(null);
  const { stats } = useStats();

  useEffect(() => {
    consumerApi.all().then((r) => setAll(visibleActions(r.items)), (e: Error) => setError(e.message));
  }, []);

  useEffect(() => {
    const q = query.trim();
    if (!q) return setResults(null);
    const t = setTimeout(() => {
      consumerApi.search(q).then(
        (r) => setResults(visibleActions(r.items)),
        () => setResults([]),
      );
    }, 250);
    return () => clearTimeout(t);
  }, [query]);

  const groups = useMemo(() => {
    const m = new Map<string, ActionDTO[]>();
    for (const a of all ?? []) m.set(a.category, [...(m.get(a.category) ?? []), a]);
    return [...m.entries()].sort(([a], [b]) => categoryName(a).localeCompare(categoryName(b)));
  }, [all]);

  return (
    <>
      <section className="c-hero">
        <h1>What do you want to get done?</h1>
        <p className="c-muted">Search for something, pick it, fill in a couple of details. We do it on the site for you and check that it worked.</p>
        <label className="c-search">
          <Search size={20} aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “postcode”, “holidays” or “asteroids”"
            aria-label="What do you want to do?"
          />
        </label>
        {stats ? (
          <p className="c-tally-live" style={{ marginTop: 14 }}>
            <span className="c-dot" aria-hidden /> {stats.siteCount} websites and {stats.actionCount} actions ready ·{" "}
            <Link href="/app/business/directory" className="c-link">
              See the directory
            </Link>
          </p>
        ) : null}
      </section>

      {error ? <p className="c-note bad">{error}</p> : null}

      {results ? (
        <section>
          <h2 className="c-h2">{results.length ? "Best matches" : "No matches yet"}</h2>
          {results.length === 0 ? <p className="c-muted">Try different words, or browse below.</p> : <ActionList items={results} names={stats?.siteNames} />}
        </section>
      ) : all === null && !error ? (
        <p className="c-muted">Loading…</p>
      ) : (
        groups.map(([cat, items]) => (
          <section key={cat}>
            <h2 className="c-h2">{categoryName(cat)}</h2>
            <ActionList items={items} names={stats?.siteNames} />
          </section>
        ))
      )}

      {all && all.length === 0 ? <p className="c-note">Nothing is available yet. Check back soon.</p> : null}

      <section id="how" className="c-how">
        <h2 className="c-h2">How it works</h2>
        <ol>
          <li>
            <b>We learn websites.</b> Our engine maps a site and learns the things you can do there, like tracking an order.
          </li>
          <li>
            <b>Everything is tested.</b> An action only shows up here after it has worked reliably in testing.
          </li>
          <li>
            <b>Every result is checked.</b> After doing something, we confirm it with the site before saying it&rsquo;s done.
          </li>
          <li>
            <b>You stay in control.</b> Anything that changes or buys something asks you to confirm first.
          </li>
        </ol>
      </section>
    </>
  );
}

function ActionList({ items, names }: { items: ActionDTO[]; names?: Record<string, string> }) {
  return (
    <ul className="c-list">
      {items.map((a) => (
        <li key={a.id}>
          <Link href={`/app/do/${encodeURIComponent(a.key)}`} className="c-item">
            <span>
              <span className="c-item-title">{a.name}</span>
              <span className="c-item-sub">{names?.[a.serviceSlug] ?? siteName(a.serviceSlug)}</span>
            </span>
            <ChevronRight size={18} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
