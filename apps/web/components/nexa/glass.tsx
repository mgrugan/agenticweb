"use client";

import { LiquidGlass } from "@/components/ui/liquid-glass";

/**
 * Liquid glass laid behind an element's content (Aceternity LiquidGlass): refracts the night sky
 * in Chromium and falls back to frosted glass elsewhere. The parent must be `position: relative`;
 * content sits above it in `.lg-content`.
 */
export function GlassLayer({ radius = 999, tint = 0.16, scale = 40, aberration = 6, bevelDepth = 16, frost = 0.6 }: { radius?: number; tint?: number; scale?: number; aberration?: number; bevelDepth?: number; frost?: number }) {
  return (
    <LiquidGlass
      aria-hidden
      radius={radius}
      tint={tint}
      scale={scale}
      aberration={aberration}
      bevelDepth={bevelDepth}
      frost={frost}
      className="lg-layer"
      style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
