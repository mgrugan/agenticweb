"use client";

import { AlertTriangle, CheckCircle2, CircleAlert, RotateCcw, ShieldCheck } from "lucide-react";
import { SideEffectBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CopyableId } from "@/components/ui/copy-button";
import { Textarea } from "@/components/ui/input";
import { ErrorState } from "@/components/ui/states";
import type { WorkflowValidationResult } from "@/lib/api";
import { cn } from "@/lib/utils";

function ValidationResult({ result }: { result: WorkflowValidationResult }) {
  const errors = result.issues.filter((i) => i.severity === "error").length;
  const warnings = result.issues.length - errors;
  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "flex flex-wrap items-center gap-3 rounded-md border px-3 py-2 text-xs",
          result.ok ? "border-success/30 bg-success-muted" : "border-danger/30 bg-danger-muted",
        )}
      >
        {result.ok ? <CheckCircle2 className="size-4 text-success" /> : <CircleAlert className="size-4 text-danger" />}
        <span className="font-medium text-foreground">{result.ok ? "Valid workflow" : "Validation failed"}</span>
        <span className="text-muted-foreground">
          {errors} error{errors === 1 ? "" : "s"} · {warnings} warning{warnings === 1 ? "" : "s"}
        </span>
        {result.effectiveSideEffect ? (
          <span className="flex items-center gap-1.5 text-muted-foreground">
            effective side effect <SideEffectBadge sideEffect={result.effectiveSideEffect} />
          </span>
        ) : null}
        {result.hash ? (
          <span className="ml-auto flex items-center gap-1.5 text-muted-foreground">
            hash <CopyableId value={result.hash} display={result.hash.slice(0, 16) + "…"} />
          </span>
        ) : null}
      </div>
      {result.issues.length > 0 ? (
        <ul className="flex flex-col divide-y divide-border/60 rounded-md border border-border">
          {result.issues.map((i, idx) => (
            <li key={idx} className="flex items-start gap-2 px-3 py-1.5 text-xs">
              {i.severity === "error" ? (
                <CircleAlert className="mt-0.5 size-3.5 shrink-0 text-danger" />
              ) : (
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warning" />
              )}
              <code className="shrink-0 font-mono text-primary">{i.path || "$"}</code>
              <span className="text-muted-foreground">{i.message}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** JSON editor for a workflow definition with server-side validation. */
export function WorkflowEditor({
  value,
  onChange,
  onValidate,
  onReset,
  dirty,
  parseError,
  validating,
  result,
  error,
  versionLabel,
}: {
  value: string;
  onChange: (v: string) => void;
  onValidate: () => void;
  onReset: () => void;
  dirty: boolean;
  parseError: string | null;
  validating: boolean;
  result: WorkflowValidationResult | undefined;
  error: unknown;
  versionLabel: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Definition editor
          <span className="font-mono text-xs text-subtle-foreground">{versionLabel}</span>
          {dirty ? <span className="text-[11px] font-normal text-warning">modified</span> : null}
        </CardTitle>
        <span className="hidden font-mono text-[11px] text-subtle-foreground sm:inline">POST /v1/workflows/:id/validate</span>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-[11px] text-subtle-foreground">
          Versions are immutable. Validating an edited definition does not change the active workflow — publishing a new version goes through
          discovery/repair and approval.
        </p>
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Workflow definition JSON"
          aria-invalid={Boolean(parseError)}
          className="min-h-[420px] bg-background"
        />
        {parseError ? <p className="font-mono text-[11px] text-danger">JSON parse error: {parseError}</p> : null}
        {error ? <ErrorState error={error} compact /> : null}
        {result ? <ValidationResult result={result} /> : null}
      </CardContent>
      <CardFooter className="justify-end">
        <Button size="sm" variant="ghost" onClick={onReset} disabled={!dirty}>
          <RotateCcw />
          Reset
        </Button>
        <Button size="sm" variant="primary" onClick={onValidate} loading={validating} disabled={Boolean(parseError)}>
          {!validating ? <ShieldCheck /> : null}
          Validate
        </Button>
      </CardFooter>
    </Card>
  );
}
