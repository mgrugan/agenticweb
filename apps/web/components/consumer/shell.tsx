"use client";

import { BarChart3, BookOpen, Building2, Globe, Home, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { TesseractWordmark } from "@/components/nexa/logo";
import dynamic from "next/dynamic";
import { LiquidMetal } from "@/components/nexa/liquid-metal";

/** A still frame of the landing page's agent network, behind the chat. */
const NetworkBackdrop = dynamic(() => import("@/components/nexa/morph-field").then((m) => m.NetworkBackdrop), { ssr: false });

const LINKS = [
  { href: "/", label: "Home", icon: Home, top: false },
  { href: "/app", label: "Use Tesseract", icon: Search, top: true },
  { href: "/#savings", label: "Compute saved", icon: BarChart3, top: false },
  { href: "/app/business", label: "For businesses", icon: Building2, top: true },
  { href: "/app/business/directory", label: "Directory", icon: Globe, top: true },
  { href: "/app/docs", label: "Docs", icon: BookOpen, top: true },
];

/** Tesseract frame: night-sky background, a top bar (links on wide screens, pull-out menu everywhere) and a footer. */
export function ConsumerShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The assistant at /app brings its own sidebar, so it gets only the sky.
  if (pathname === "/app")
    return (
      <div className="c c-bare">
        <div className="c-sky c-plain" aria-hidden />
        <NetworkBackdrop />
        {children}
      </div>
    );

  return (
    <div className="c">
      <div className="c-sky c-plain" aria-hidden />
      <header className="c-bar">
        <div className="c-bar-inner">
          <button className="c-icon-btn c-menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
          <Link href="/" className="c-brand" aria-label="Tesseract home">
            <TesseractWordmark />
          </Link>
          <nav className="c-toplinks" aria-label="Main">
            {LINKS.filter((l) => l.top).map((l) => (
              <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>
                {l.label}
              </Link>
            ))}
          </nav>
          <LiquidMetal href="/app/business#connect" size="sm" className="c-bar-cta">
            Get API key
          </LiquidMetal>
        </div>
      </header>

      <div className={`c-scrim ${open ? "show" : ""}`} onClick={() => setOpen(false)} aria-hidden />
      <nav className={`c-drawer ${open ? "show" : ""}`} aria-label="Menu" aria-hidden={!open}>
        <div className="c-drawer-head">
          <TesseractWordmark />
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

      <main className={`c-main ${wide ? "wide" : ""}`}>{children}</main>

      <footer className="c-footer">
        <div className="c-footer-inner">
          <TesseractWordmark />
          <nav aria-label="Footer">
            <Link href="/app">Use Tesseract</Link>
            <Link href="/app/business">For businesses</Link>
            <Link href="/app/business/directory">Directory</Link>
            <Link href="/app/docs">Docs</Link>
            <a href="/docs">API reference</a>
          </nav>
          <p className="c-muted c-small">© {new Date().getFullYear()} Tesseract. Every listed action is tested live before it&rsquo;s shown.</p>
        </div>
      </footer>
    </div>
  );
}
