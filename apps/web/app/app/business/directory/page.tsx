"use client";

import { ArrowLeft, ChevronDown, ChevronRight, ExternalLink, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { categoryName } from "@/components/consumer/lib";
import { useStats } from "@/components/consumer/stats";

export default function DirectoryPage() {
  const { stats, error } = useStats();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const sites = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (stats?.sites ?? []).filter((s) => {
      if (category && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.slug.includes(q) ||
        categoryName(s.category).toLowerCase().includes(q) ||
        s.actions.some((a) => a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q))
      );
    });
  }, [stats, query, category]);

  const actionCount = sites.reduce((n, s) => n + s.actions.length, 0);

  return (
    <>
      <Link href="/app/business" className="c-back">
        <ArrowLeft size={16} /> For businesses
      </Link>
      <h1 className="c-title">Website directory</h1>
      <p className="c-muted">Every website listed here has actions that passed live testing. Tap a site to see what you can do on it.</p>

      <label className="c-search">
        <Search size={20} aria-hidden />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search websites or actions" aria-label="Search websites or actions" />
      </label>

      {stats ? (
        <div className="c-chips" role="group" aria-label="Filter by topic">
          <button className={`c-chip ${category === null ? "active" : ""}`} onClick={() => setCategory(null)} aria-pressed={category === null}>
            All
          </button>
          {stats.categories.map((c) => (
            <button key={c} className={`c-chip ${category === c ? "active" : ""}`} onClick={() => setCategory(category === c ? null : c)} aria-pressed={category === c}>
              {categoryName(c)}
            </button>
          ))}
        </div>
      ) : null}

      {error && !stats ? <p className="c-note bad">The directory is unavailable right now. Please try again shortly.</p> : null}
      {!stats && !error ? <p className="c-note">Loading…</p> : null}

      {stats ? (
        <>
          <h2 className="c-h2" aria-live="polite">
            {sites.length} {sites.length === 1 ? "website" : "websites"} · {actionCount} actions
          </h2>
          {sites.length === 0 ? <p className="c-muted">No websites match. Try other words or another topic.</p> : null}
          <ul className="c-sites">
            {sites.map((s) => {
              const isOpen = open === s.slug;
              return (
                <li key={s.slug} className="c-site">
                  <button onClick={() => setOpen(isOpen ? null : s.slug)} aria-expanded={isOpen}>
                    <span className="c-site-main">
                      <span className="c-site-name">{s.name}</span>
                      <span className="c-site-meta">{categoryName(s.category)}</span>
                    </span>
                    <span className="c-badge">
                      {s.actions.length} {s.actions.length === 1 ? "action" : "actions"}
                    </span>
                    {isOpen ? <ChevronDown size={18} aria-hidden /> : <ChevronRight size={18} aria-hidden />}
                  </button>
                  {isOpen ? (
                    <div className="c-site-body">
                      <ul className="c-list">
                        {s.actions.map((a) => (
                          <li key={a.key}>
                            <Link href={`/app/do/${encodeURIComponent(a.key)}`} className="c-item">
                              <span>
                                <span className="c-item-title">{a.name}</span>
                                <span className="c-item-sub">
                                  <code>{a.key}</code>
                                </span>
                              </span>
                              <ChevronRight size={18} aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {s.homepage ? (
                        <a className="c-site-home c-link" href={s.homepage} target="_blank" rel="noreferrer noopener">
                          Visit {s.name} <ExternalLink size={14} />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </>
  );
}
