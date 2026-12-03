"use client";

import { useMemo } from "react";
import type { ExecutionSource } from "@/lib/api";
import { useExecutions } from "./use-executions";
import { useUrlState } from "./use-url-state";

const KEYS = ["status", "actionId", "source", "offset", "id"] as const;
export const EXECUTIONS_PAGE_SIZE = 50;

/** Executions list filters + drawer selection, synced to the URL. */
export function useExecutionsPage() {
  const [url, setUrl] = useUrlState(KEYS);
  const offset = Number(url.offset) || 0;
  const params = useMemo(
    () => ({
      ...(url.status ? { status: url.status } : {}),
      ...(url.actionId ? { actionId: url.actionId } : {}),
      ...(url.source ? { source: url.source as ExecutionSource } : {}),
      limit: EXECUTIONS_PAGE_SIZE,
      offset,
    }),
    [url.status, url.actionId, url.source, offset],
  );
  const list = useExecutions(params);
  return {
    list,
    status: url.status,
    setStatus: (v: string) => setUrl({ status: v, offset: null }),
    actionId: url.actionId,
    setActionId: (v: string) => setUrl({ actionId: v, offset: null }),
    source: url.source,
    setSource: (v: string) => setUrl({ source: v, offset: null }),
    offset,
    setOffset: (o: number) => setUrl({ offset: o ? String(o) : null }),
    selectedId: url.id || null,
    select: (id: string | null) => setUrl({ id }),
    limit: EXECUTIONS_PAGE_SIZE,
  };
}
