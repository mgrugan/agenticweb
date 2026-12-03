"use client";

import type { DiscoveryJobDTO } from "@iae/shared-types";
import { useEffect, useRef, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

const LEVEL = {
  info: "text-info",
  warn: "text-warning",
  error: "text-danger",
} as const;

/** Terminal-style log stream; auto-scrolls while following. */
export function JobLog({ log, live }: { log: DiscoveryJobDTO["log"]; live: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [follow, setFollow] = useState(true);

  useEffect(() => {
    if (follow && ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [log.length, follow]);

  return (
    <div className="flex flex-col rounded-lg border border-border bg-background">
      <div className="flex h-9 items-center justify-between border-b border-border px-3">
        <span className="flex items-center gap-2 text-xs font-medium text-foreground">
          Log
          {live ? <span className="size-1.5 animate-pulse rounded-full bg-success" /> : null}
          <span className="font-mono text-[10px] text-subtle-foreground">{log.length} lines</span>
        </span>
        <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
          Follow
          <Switch checked={follow} onCheckedChange={setFollow} />
        </label>
      </div>
      <div ref={ref} className="h-80 overflow-y-auto p-3 font-mono text-[11px] leading-5 scrollbar-thin">
        {log.length === 0 ? <span className="text-subtle-foreground">Waiting for worker…</span> : null}
        {log.map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className="shrink-0 text-subtle-foreground">{formatTime(l.at)}</span>
            <span className={cn("w-10 shrink-0 uppercase", LEVEL[l.level])}>{l.level}</span>
            <span className="min-w-0 break-words text-foreground">{l.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
