"use client";

import * as React from "react";

export type ThemeMode = "auto" | "light" | "dark";

/**
 * Resolves any CSS color (hex, rgb, hsl, oklch, color-mix…) to a hex string three.js understands,
 * by painting it onto a 1×1 canvas.
 */
function toHex(css: string, fallback: string): string {
  if (typeof document === "undefined" || !css.trim()) return fallback;
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const ctx = c.getContext("2d");
  if (!ctx) return fallback;
  ctx.fillStyle = fallback;
  ctx.fillStyle = css.trim();
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((v) => (v ?? 0).toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Reads the page's `--primary` and `--muted-foreground` tokens (from the nearest themed scope)
 * and keeps them in sync when the theme class on <html> changes.
 */
export function useShadcnTheme(theme: ThemeMode = "auto", scope?: React.RefObject<HTMLElement | null>) {
  const read = React.useCallback(() => {
    const el = scope?.current ?? (typeof document !== "undefined" ? (document.querySelector(".c") as HTMLElement | null) ?? document.documentElement : null);
    if (!el) return { primaryColor: "#7aa2ff", mutedColor: "#9aa6c7" };
    const cs = getComputedStyle(el);
    const dark = theme === "dark" || (theme === "auto" && (document.documentElement.classList.contains("dark") || matchMedia("(prefers-color-scheme: dark)").matches));
    return {
      primaryColor: toHex(cs.getPropertyValue("--primary"), dark ? "#7aa2ff" : "#2f5bea"),
      mutedColor: toHex(cs.getPropertyValue("--muted-foreground"), dark ? "#9aa6c7" : "#6f6b65"),
    };
  }, [theme, scope]);

  const [colors, setColors] = React.useState({ primaryColor: "#7aa2ff", mutedColor: "#9aa6c7" });
  React.useEffect(() => {
    setColors(read());
    const mo = new MutationObserver(() => setColors(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => mo.disconnect();
  }, [read]);
  return colors;
}
