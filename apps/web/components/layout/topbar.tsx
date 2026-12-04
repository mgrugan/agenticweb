"use client";

import { Building2, LogOut, Menu, Moon, Search, Settings, Sun, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Kbd } from "@/components/ui/misc";
import { useHotkey } from "@/hooks/use-ui";
import { cn } from "@/lib/utils";
import { SystemStatus } from "./system-status";

export function GlobalSearch({ className }: { className?: string }) {
  const router = useRouter();
  const ref = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  const focus = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    ref.current?.focus();
    ref.current?.select();
  }, []);
  useHotkey("k", focus, { meta: true });

  return (
    <form
      role="search"
      className={cn("relative w-full max-w-md", className)}
      onSubmit={(e) => {
        e.preventDefault();
        const query = q.trim();
        router.push(query ? `/actions?q=${encodeURIComponent(query)}` : "/actions");
        ref.current?.blur();
      }}
    >
      <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-subtle-foreground" />
      <input
        ref={ref}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search actions…"
        aria-label="Search actions"
        className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-14 text-[13px] text-foreground placeholder:text-subtle-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
      />
      <Kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 sm:inline-flex">
        {isMac ? "⌘" : "Ctrl"} K
      </Kbd>
    </form>
  );
}

export interface Org {
  id: string;
  name: string;
  plan: string;
}

/** Reusable organization selector. Single org for now; built to take a list. */
export function OrgSelector({ orgs, currentId, onSelect }: { orgs: Org[]; currentId: string; onSelect?: (id: string) => void }) {
  const current = orgs.find((o) => o.id === currentId) ?? orgs[0];
  if (!current) return null;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="max-w-44 gap-2 text-foreground">
          <span className="flex size-5 items-center justify-center rounded bg-surface-2 text-[10px] font-semibold text-muted-foreground">
            {current.name.slice(0, 1)}
          </span>
          <span className="hidden truncate lg:inline">{current.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Organizations</DropdownMenuLabel>
        {orgs.map((o) => (
          <DropdownMenuCheckItem key={o.id} checked={o.id === current.id} onSelect={() => onSelect?.(o.id)}>
            <span className="flex-1 truncate">{o.name}</span>
            <span className="font-mono text-[10px] text-subtle-foreground">{o.plan}</span>
          </DropdownMenuCheckItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>
          <Building2 />
          Create organization
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = !mounted || resolvedTheme !== "light";
  return (
    <Button variant="ghost" size="icon-sm" onClick={() => setTheme(dark ? "light" : "dark")} aria-label="Toggle theme">
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}

export function AccountMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account"
          className="flex size-7 items-center justify-center rounded-full border border-border-strong bg-surface-2 text-[11px] font-medium text-muted-foreground hover:text-foreground"
        >
          OP
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <span className="block text-[13px] text-foreground">Dashboard operator</span>
          <span className="block font-normal">Tesseract admin</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/settings">
            <Settings />
            Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/permissions">
            <User />
            Agents & API keys
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={async () => {
            await fetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
            window.location.assign("/admin/login");
          }}
        >
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const ORGS: Org[] = [{ id: "nexa", name: "Tesseract", plan: "preview" }];

export function Topbar({ onOpenMobileNav }: { onOpenMobileNav: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center gap-2 border-b border-border bg-background/85 px-3 backdrop-blur sm:px-4">
      <Button variant="ghost" size="icon-sm" className="md:hidden" onClick={onOpenMobileNav} aria-label="Open navigation">
        <Menu />
      </Button>
      <GlobalSearch />
      <div className="ml-auto flex items-center gap-1">
        <SystemStatus />
        <OrgSelector orgs={ORGS} currentId="nexa" />
        <ThemeToggle />
        <AccountMenu />
      </div>
    </header>
  );
}
