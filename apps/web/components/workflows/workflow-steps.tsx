"use client";

import {
  CheckCheck,
  CircleHelp,
  Code2,
  CornerDownRight,
  FileSearch,
  Globe,
  GitFork,
  type LucideIcon,
  MousePointerClick,
  Navigation,
  ShieldCheck,
  SquareCheck,
  TextCursorInput,
} from "lucide-react";
import { useState } from "react";
import type { StepType } from "@iae/shared-types";
import { Badge } from "@/components/ui/badge";
import { JsonViewer } from "@/components/ui/json-viewer";
import { EmptyState } from "@/components/ui/states";
import { parseSteps, type StepView } from "@/lib/workflow";
import { cn } from "@/lib/utils";

const ICONS: Record<StepType | "unknown", LucideIcon> = {
  http_request: Globe,
  browser_navigate: Navigation,
  browser_select: FileSearch,
  browser_fill: TextCursorInput,
  browser_click: MousePointerClick,
  extract: CornerDownRight,
  assert: SquareCheck,
  assert_schema: Code2,
  verify_outcome: ShieldCheck,
  return: CheckCheck,
  branch: GitFork,
  unknown: CircleHelp,
};

const ACCENT: Partial<Record<StepType | "unknown", string>> = {
  http_request: "text-info border-info/30 bg-info-muted",
  verify_outcome: "text-success border-success/30 bg-success-muted",
  assert: "text-warning border-warning/30 bg-warning-muted",
  assert_schema: "text-warning border-warning/30 bg-warning-muted",
  branch: "text-primary border-primary/30 bg-primary-muted",
  unknown: "text-danger border-danger/30 bg-danger-muted",
};

function StepCard({ step, last }: { step: StepView; last: boolean }) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[step.type];
  return (
    <li className="relative flex gap-3">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            "z-10 flex size-7 shrink-0 items-center justify-center rounded-md border",
            ACCENT[step.type] ?? "border-border-strong bg-surface-2 text-muted-foreground",
          )}
        >
          <Icon className="size-3.5" />
        </span>
        {!last ? <span className="w-px flex-1 bg-border-strong" /> : null}
      </div>
      <div className={cn("min-w-0 flex-1", !last && "pb-3")}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-left transition-colors hover:border-border-strong"
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-subtle-foreground">{step.index}</span>
            <span className="text-[13px] font-medium text-foreground">{step.title}</span>
            <Badge tone="outline" mono>
              {step.type}
            </Badge>
            {step.id ? <span className="ml-auto truncate font-mono text-[10px] text-subtle-foreground">#{step.id}</span> : null}
          </div>
          {step.detail.length > 0 ? (
            <div className="mt-1 flex flex-col gap-0.5">
              {step.detail.map((d, i) => (
                <code key={i} className="truncate font-mono text-[11px] text-muted-foreground">
                  {d}
                </code>
              ))}
            </div>
          ) : null}
        </button>
        {open ? <JsonViewer value={step.raw} className="mt-1.5" defaultDepth={3} title="step" maxHeightClass="max-h-64" /> : null}
        {step.children.map((branch) => (
          <div key={branch.label} className="mt-2 border-l border-dashed border-border-strong pl-3">
            <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wide text-primary">{branch.label}</span>
            <StepList steps={branch.steps} />
          </div>
        ))}
      </div>
    </li>
  );
}

function StepList({ steps }: { steps: StepView[] }) {
  return (
    <ol className="flex flex-col">
      {steps.map((s, i) => (
        <StepCard key={s.index} step={s} last={i === steps.length - 1} />
      ))}
    </ol>
  );
}

/** Vertical pipeline of workflow steps, coloured by step type. Click a card for its raw JSON. */
export function WorkflowSteps({ steps }: { steps: unknown }) {
  const parsed = parseSteps(steps);
  if (parsed.length === 0) return <EmptyState compact title="No steps" description="This workflow definition has no steps." />;
  return <StepList steps={parsed} />;
}
