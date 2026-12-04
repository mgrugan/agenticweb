"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { TesseractMark } from "@/components/nexa/logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "@/components/ui/tooltip";
import { isActivePath, NAV_GROUPS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function BrandMark({ collapsed }: { collapsed?: boolean }) {
  return (
    <Link href="/admin" className="flex min-w-0 items-center gap-2">
      <span className="flex size-6 shrink-0 items-center justify-center text-white"><TesseractMark size={22} /></span>
      {!collapsed ? (
        <span className="nx-word truncate text-[15px] text-foreground">
          Tesseract <span className="ml-1 font-mono text-[10px] font-normal uppercase tracking-wider text-subtle-foreground">admin</span>
        </span>
      ) : null}
    </Link>
  );
}

export function SidebarNav({ collapsed, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-4 px-2" aria-label="Main">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-px">
          {!collapsed ? (
            <span className="px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-subtle-foreground">{group.label}</span>
          ) : (
            <span className="mx-auto mb-1 h-px w-5 bg-border" />
          )}
          {group.items.map((item) => {
            const active = isActivePath(pathname, item.href);
            const Icon = item.icon;
            const link = (
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-7 items-center gap-2 rounded-md px-2 text-[13px] transition-colors",
                  collapsed && "justify-center px-0",
                  active
                    ? "bg-surface-2 font-medium text-foreground"
                    : "text-muted-foreground hover:bg-surface-2/60 hover:text-foreground",
                )}
              >
                <Icon className={cn("size-4 shrink-0", active ? "text-primary" : "text-subtle-foreground")} />
                {!collapsed ? <span className="truncate">{item.label}</span> : <span className="sr-only">{item.label}</span>}
              </Link>
            );
            return collapsed ? (
              <Tooltip key={item.href} content={item.label} side="right">
                {link}
              </Tooltip>
            ) : (
              <div key={item.href}>{link}</div>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-150 md:flex",
        collapsed ? "w-14" : "w-56",
      )}
    >
      <div className={cn("flex h-12 items-center border-b border-border px-3", collapsed && "justify-center px-0")}>
        <BrandMark collapsed={collapsed} />
      </div>
      <div className="flex-1 overflow-y-auto py-3 scrollbar-thin">
        <SidebarNav collapsed={collapsed} />
      </div>
      <div className={cn("flex items-center border-t border-border p-2", collapsed ? "justify-center" : "justify-between")}>
        {!collapsed ? <span className="pl-1 font-mono text-[10px] text-subtle-foreground">v0.1.0 · api v1</span> : null}
        <button
          type="button"
          onClick={onToggle}
          className="rounded p-1.5 text-muted-foreground hover:bg-surface-2 hover:text-foreground"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
        </button>
      </div>
    </aside>
  );
}
