"use client";

import { useCallback, useEffect, useState } from "react";

/** Debounce a value. */
export function useDebounced<T>(value: T, delayMs = 250): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delayMs);
    return () => clearTimeout(t);
  }, [value, delayMs]);
  return v;
}

/** Register a global keyboard shortcut, e.g. useHotkey("k", fn, { meta: true }). */
export function useHotkey(key: string, handler: (e: KeyboardEvent) => void, opts: { meta?: boolean } = {}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== key.toLowerCase()) return;
      if (opts.meta && !(e.metaKey || e.ctrlKey)) return;
      handler(e);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [key, handler, opts.meta]);
}

/** Boolean persisted in localStorage (per-viewer UI preference). */
export function usePersistentBoolean(storageKey: string, initial: boolean) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw !== null) setValue(raw === "1");
    } catch {
      /* storage unavailable */
    }
  }, [storageKey]);
  const update = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setValue((prev) => {
        const v = typeof next === "function" ? next(prev) : next;
        try {
          window.localStorage.setItem(storageKey, v ? "1" : "0");
        } catch {
          /* ignore */
        }
        return v;
      });
    },
    [storageKey],
  );
  return [value, update] as const;
}

/** Re-render every `ms` so relative timestamps stay fresh. */
export function useNow(ms = 5000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}
