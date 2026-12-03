"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn, prettyJson } from "@/lib/utils";
import { CopyButton } from "./copy-button";

function Primitive({ value }: { value: unknown }) {
  if (value === null) return <span className="text-subtle-foreground">null</span>;
  if (value === undefined) return <span className="text-subtle-foreground">undefined</span>;
  switch (typeof value) {
    case "string":
      return <span className="break-all text-success">&quot;{value}&quot;</span>;
    case "number":
      return <span className="text-info">{String(value)}</span>;
    case "boolean":
      return <span className="text-warning">{String(value)}</span>;
    default:
      return <span>{String(value)}</span>;
  }
}

function Node({ name, value, depth, defaultDepth }: { name?: string; value: unknown; depth: number; defaultDepth: number }) {
  const isObj = typeof value === "object" && value !== null;
  const [open, setOpen] = useState(depth < defaultDepth);
  const label = name !== undefined ? <span className="text-primary">{name}</span> : null;

  if (!isObj) {
    return (
      <div className="pl-4">
        {label}
        {label ? <span className="text-subtle-foreground">: </span> : null}
        <Primitive value={value} />
      </div>
    );
  }

  const isArr = Array.isArray(value);
  const entries: Array<[string, unknown]> = isArr
    ? (value as unknown[]).map((v, i) => [String(i), v])
    : Object.entries(value as Record<string, unknown>);
  const [o, c] = isArr ? ["[", "]"] : ["{", "}"];

  if (entries.length === 0) {
    return (
      <div className="pl-4">
        {label}
        {label ? <span className="text-subtle-foreground">: </span> : null}
        <span className="text-subtle-foreground">
          {o}
          {c}
        </span>
      </div>
    );
  }

  return (
    <div className={cn(depth > 0 && "pl-4")}>
      <button
        type="button"
        onClick={() => setOpen((x) => !x)}
        className="-ml-4 inline-flex items-center text-left hover:text-foreground"
      >
        <ChevronRight className={cn("size-3 text-subtle-foreground transition-transform", open && "rotate-90")} />
        {label}
        {label ? <span className="text-subtle-foreground">: </span> : null}
        <span className="text-subtle-foreground">{o}</span>
        {!open ? (
          <span className="text-subtle-foreground">
            {" "}
            {entries.length} {isArr ? "items" : "keys"} {c}
          </span>
        ) : null}
      </button>
      {open ? (
        <>
          {entries.map(([k, v]) => (
            <Node key={k} name={isArr ? undefined : k} value={v} depth={depth + 1} defaultDepth={defaultDepth} />
          ))}
          <div className="text-subtle-foreground">{c}</div>
        </>
      ) : null}
    </div>
  );
}

export interface JsonViewerProps {
  value: unknown;
  /** Levels expanded by default. */
  defaultDepth?: number;
  className?: string;
  maxHeightClass?: string;
  copyable?: boolean;
  title?: string;
}

/** Collapsible, monospaced JSON tree with copy. */
export function JsonViewer({ value, defaultDepth = 2, className, maxHeightClass = "max-h-96", copyable = true, title }: JsonViewerProps) {
  return (
    <div className={cn("relative rounded-md border border-border bg-background", className)}>
      {title || copyable ? (
        <div className="flex h-8 items-center justify-between border-b border-border pl-3 pr-1">
          <span className="text-[11px] font-medium uppercase tracking-wide text-subtle-foreground">{title ?? "JSON"}</span>
          {copyable ? <CopyButton value={prettyJson(value)} /> : null}
        </div>
      ) : null}
      <div className={cn("overflow-auto p-3 pl-6 font-mono text-xs leading-5 text-foreground scrollbar-thin", maxHeightClass)}>
        <Node value={value} depth={0} defaultDepth={defaultDepth} />
      </div>
    </div>
  );
}

/** Plain pre-formatted code block (curl / SDK snippets). */
export function CodeBlock({ code, title, className }: { code: string; title?: string; className?: string }) {
  return (
    <div className={cn("rounded-md border border-border bg-background", className)}>
      <div className="flex h-8 items-center justify-between border-b border-border pl-3 pr-1">
        <span className="text-[11px] font-medium uppercase tracking-wide text-subtle-foreground">{title ?? "Code"}</span>
        <CopyButton value={code} />
      </div>
      <pre className="overflow-auto p-3 font-mono text-xs leading-5 text-foreground scrollbar-thin">{code}</pre>
    </div>
  );
}
