"use client";

import type { ActionStatus } from "@iae/shared-types";
import { useEffect, useMemo, useRef, useState } from "react";
import { useActionFacets, useActionSearch } from "./use-actions";
import { useDebounced } from "./use-ui";
import { useUrlState } from "./use-url-state";

const KEYS = ["q", "service", "category", "status", "offset"] as const;
export const EXPLORER_PAGE_SIZE = 50;

/** Explorer state is kept in the URL so searches are shareable (and the topbar can deep-link). */
export function useExplorer() {
  const [url, setUrl] = useUrlState(KEYS);
  const [draft, setDraft] = useState(url.q);
  const pushed = useRef(url.q);

  // Keep the input in sync when something else (e.g. the topbar search) changes ?q=.
  useEffect(() => {
    if (url.q !== pushed.current) {
      pushed.current = url.q;
      setDraft(url.q);
    }
  }, [url.q]);

  const debounced = useDebounced(draft, 300);
  useEffect(() => {
    if (debounced !== url.q) {
      pushed.current = debounced;
      setUrl({ q: debounced, offset: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const offset = Number(url.offset) || 0;
  const request = useMemo(
    () => ({
      query: url.q,
      ...(url.service ? { service: url.service } : {}),
      ...(url.category ? { category: url.category } : {}),
      ...(url.status ? { status: url.status as ActionStatus } : {}),
      limit: EXPLORER_PAGE_SIZE,
      offset,
    }),
    [url.q, url.service, url.category, url.status, offset],
  );

  const results = useActionSearch(request);
  const facets = useActionFacets();

  return {
    draft,
    setDraft,
    filters: { service: url.service, category: url.category, status: url.status },
    setFilter: (k: "service" | "category" | "status", v: string) => setUrl({ [k]: v, offset: null }),
    clear: () => {
      setDraft("");
      setUrl({ q: null, service: null, category: null, status: null, offset: null });
    },
    offset,
    setOffset: (o: number) => setUrl({ offset: o ? String(o) : null }),
    results,
    facets,
    limit: EXPLORER_PAGE_SIZE,
  };
}
