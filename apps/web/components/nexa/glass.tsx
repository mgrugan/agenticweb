"use client";

import { LiquidGlass } from "@/components/ui/liquid-glass";

/**
 * Thick, dark liquid glass (strong refracting rim, light tint) laid behind an element's content (Aceternity LiquidGlass): refracts the night sky
 * in Chromium and falls back to frosted glass elsewhere. The parent must be `position: relative`;
 * content sits above it in `.lg-content`.
 */
export function GlassLayer({ radius = 999, tint = 0.05, scale = 80, aberration = 12, bevelDepth = 26, frost = 0.3, body = "rgb(14 10 40 / 0.28)" }: { radius?: number; tint?: number; scale?: number; aberration?: number; bevelDepth?: number; frost?: number; body?: string }) {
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
      style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", backgroundColor: body }}
    />
  );
}
