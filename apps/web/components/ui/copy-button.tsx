"use client";

import { Check, Copy } from "lucide-react";
import { useCopy } from "@/hooks/use-copy";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export function CopyButton({
  value,
  label,
  className,
  size = "icon-sm",
}: {
  value: string;
  label?: string;
  className?: string;
  size?: "icon-sm" | "xs" | "sm";
}) {
  const { copied, copy } = useCopy();
  return (
    <Button
      type="button"
      variant="ghost"
      size={label ? (size === "icon-sm" ? "xs" : size) : size}
      className={cn(copied && "text-success", className)}
      onClick={() => void copy(value)}
      aria-label={label ?? "Copy"}
    >
      {copied ? <Check /> : <Copy />}
      {label ? <span>{copied ? "Copied" : label}</span> : null}
    </Button>
  );
}

/** Monospace identifier with a hover copy affordance. */
export function CopyableId({ value, display, className }: { value: string; display?: string; className?: string }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        void copy(value);
      }}
      title={copied ? "Copied" : `Copy ${value}`}
      className={cn(
        "group inline-flex max-w-full items-center gap-1 truncate font-mono text-xs text-foreground hover:text-primary",
        className,
      )}
    >
      <span className="truncate">{display ?? value}</span>
      {copied ? (
        <Check className="size-3 shrink-0 text-success" />
      ) : (
        <Copy className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-60" />
      )}
    </button>
  );
}
