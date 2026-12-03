"use client";

import { AlertTriangle, Inbox, RotateCw, type LucideIcon } from "lucide-react";
import * as React from "react";
import { isApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Skeleton } from "./misc";

export interface EmptyStateProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: LucideIcon;
  action?: React.ReactNode;
  className?: string;
  compact?: boolean;
}

export function EmptyState({ title, description, icon: Icon = Inbox, action, className, compact }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", compact ? "gap-1.5 py-6" : "gap-2 py-12", className)}>
      <div className="flex size-8 items-center justify-center rounded-md border border-border bg-surface-2 text-muted-foreground">
        <Icon className="size-4" />
      </div>
      <p className="text-[13px] font-medium text-foreground">{title}</p>
      {description ? <p className="max-w-sm text-xs text-muted-foreground">{description}</p> : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}

/** Renders an API error `{ error: { code, message, details? } }` legibly. */
export function ErrorState({
  error,
  onRetry,
  className,
  compact,
}: {
  error: unknown;
  onRetry?: () => void;
  className?: string;
  compact?: boolean;
}) {
  const code = isApiError(error) ? error.code : "ERROR";
  const status = isApiError(error) ? error.status : null;
  const message = error instanceof Error ? error.message : "Something went wrong";
  const details = isApiError(error) ? error.details : undefined;
  const unreachable = code === "UPSTREAM_UNAVAILABLE" || code === "NETWORK_ERROR";
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-md border border-danger/30 bg-danger-muted text-[13px]",
        compact ? "p-2.5" : "p-3.5",
        className,
      )}
    >
      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-foreground">{unreachable ? "API unreachable" : "Request failed"}</span>
          <span className="font-mono text-[11px] text-danger">
            {code}
            {status ? ` · ${status}` : ""}
          </span>
        </div>
        <p className="mt-0.5 break-words text-muted-foreground">{message}</p>
        {details !== undefined && details !== null ? (
          <pre className="mt-2 max-h-40 overflow-auto rounded bg-background/60 p-2 font-mono text-[11px] text-muted-foreground scrollbar-thin">
            {JSON.stringify(details, null, 2)}
          </pre>
        ) : null}
        {unreachable ? (
          <p className="mt-1 text-xs text-subtle-foreground">
            Check that the API is running and <code className="font-mono">IAE_API_URL</code> is set for the web server.
          </p>
        ) : null}
      </div>
      {onRetry ? (
        <Button size="xs" variant="ghost" onClick={onRetry}>
          <RotateCw />
          Retry
        </Button>
      ) : null}
    </div>
  );
}

export function LoadingBlock({ rows = 3, className }: { rows?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-4 w-full" />
      ))}
    </div>
  );
}

/** Uniform handling of loading / error for a query result. */
export function QueryState<T>({
  query,
  children,
  loading,
  className,
}: {
  query: { data: T | undefined; error: unknown; isLoading: boolean; refetch: () => unknown };
  children: (data: T) => React.ReactNode;
  loading?: React.ReactNode;
  className?: string;
}) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  if (query.error) return <ErrorState error={query.error} onRetry={() => void query.refetch()} className={className} />;
  return <>{loading ?? <LoadingBlock className={className} />}</>;
}

/** Inline result of a mutation: success text or error. */
export function MutationFeedback({
  error,
  success,
  className,
}: {
  error: unknown;
  success?: React.ReactNode;
  className?: string;
}) {
  if (error) return <ErrorState error={error} compact className={className} />;
  if (success) return <p className={cn("text-xs text-success", className)}>{success}</p>;
  return null;
}
