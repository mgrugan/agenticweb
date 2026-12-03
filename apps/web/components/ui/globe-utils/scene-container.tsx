"use client";

import { Canvas } from "@react-three/fiber";
import * as React from "react";
import type { ThemeMode } from "./use-shadcn-theme";

export type SceneContainerProps = {
  children: React.ReactNode;
  className?: string;
  theme?: ThemeMode;
  /** Lighting preset. "night" is dim and cool; "day" is brighter. */
  environment?: "night" | "day" | "none";
  camera?: [number, number, number];
  fov?: number;
};

/**
 * Transparent three.js canvas that fills its parent. Renders on demand only when the
 * visitor prefers reduced motion, and pauses while scrolled out of view.
 */
export function SceneContainer({ children, className, environment = "night", camera = [0, 0, 6], fov = 45 }: SceneContainerProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(true);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { rootMargin: "100px" });
    if (ref.current) io.observe(ref.current);
    return () => {
      mq.removeEventListener("change", onChange);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ width: "100%", height: "100%" }} aria-hidden>
      <Canvas
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        camera={{ position: camera, fov }}
        frameloop={reduced || !visible ? "demand" : "always"}
        style={{ background: "transparent" }}
      >
        {environment !== "none" ? <ambientLight intensity={environment === "night" ? 0.4 : 1} /> : null}
        {children}
      </Canvas>
    </div>
  );
}
