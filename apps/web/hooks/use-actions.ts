"use client";

import type { ActionSearchRequest } from "@iae/shared-types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { api, type ListActionsParams } from "@/lib/api";
import { qk } from "@/lib/query-keys";

export function useActions(params: ListActionsParams = {}) {
  return useQuery({
    queryKey: qk.actions.list(params),
    queryFn: () => api.actions.list(params),
    placeholderData: keepPreviousData,
  });
}

/** Keyword search (POST /v1/actions/search). Semantic search is planned server-side. */
export function useActionSearch(req: Partial<ActionSearchRequest>) {
  return useQuery({
    queryKey: qk.actions.search(req),
    queryFn: () => api.actions.search(req),
    placeholderData: keepPreviousData,
  });
}

export function useActionFacets() {
  return useQuery({ queryKey: qk.actions.facets, queryFn: api.actions.facets, staleTime: 60_000 });
}

export function useAction(idOrKey: string | null | undefined) {
  return useQuery({
    queryKey: qk.actions.detail(idOrKey ?? ""),
    queryFn: () => api.actions.get(idOrKey ?? ""),
    enabled: Boolean(idOrKey),
  });
}
