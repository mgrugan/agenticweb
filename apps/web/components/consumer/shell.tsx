"use client";

import { BarChart3, BookOpen, Building2, Globe, Home, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

const LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/app", label: "Use the app", icon: Search },
  { href: "/#savings", label: "Compute saved", icon: BarChart3 },
  { href: "/app/business", label: "For businesses", icon: Building2 },
  { href: "/app/business/directory", label: "Website directory", icon: Globe },
  { href: "/app/docs", label: "Documentation", icon: BookOpen },
];

/** Consumer frame: a top bar with a pull-out menu. */
export function ConsumerShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="c">
      <header className="c-bar">
        <button className="c-icon-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={20} />
        </button>
        <Link href="/" className="c-brand">
          Action Engine
        </Link>
        <span style={{ width: 40 }} />
      </header>

      <div className={`c-scrim ${open ? "show" : ""}`} onClick={() => setOpen(false)} aria-hidden />
      <nav className={`c-drawer ${open ? "show" : ""}`} aria-label="Menu" aria-hidden={!open}>
        <div className="c-drawer-head">
          <span className="c-brand">Action Engine</span>
          <button className="c-icon-btn" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <X size={20} />
          </button>
        </div>
        {LINKS.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={`c-drawer-link ${pathname === href ? "active" : ""}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            <Icon size={18} />
            {label}
          </Link>
        ))}
        <p className="c-drawer-foot">Preview. Read-only actions on public websites.</p>
      </nav>

      <main className="c-main">{children}</main>
    </div>
  );
}
