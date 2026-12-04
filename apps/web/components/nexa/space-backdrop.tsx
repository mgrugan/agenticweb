"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed page backdrop: deep space, a planet horizon whose rim glows yellow into blue,
 * and slowly drifting blue particles (canvas). Pauses when the tab is hidden and
 * stays still for reduced motion.
 */
export function SpaceBackdrop({ variant = "main" }: { variant?: "main" | "chat" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; hue: number };
    let parts: P[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;

    const seed = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(260, Math.round((w * h) / 7000));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.85 ? 0.6 + Math.random() * 1.1 : 1.6 + Math.random() * 1.4,
        vx: (Math.random() - 0.3) * 0.12,
        vy: -(0.04 + Math.random() * 0.22),
        a: 0.35 + Math.random() * 0.65,
        tw: Math.random() * Math.PI * 2,
        hue: 210 + Math.random() * 25,
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
          if (p.x < -4) p.x = w + 4;
          if (p.x > w + 4) p.x = -4;
        }
        const twinkle = reduce ? 1 : 0.65 + 0.35 * Math.sin(t / 900 + p.tw);
        const alpha = p.a * twinkle;
        if (p.r > 1.5) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          g.addColorStop(0, `hsla(${p.hue}, 100%, 75%, ${alpha})`);
          g.addColorStop(1, `hsla(${p.hue}, 100%, 60%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `hsla(${p.hue}, 100%, ${p.r > 1.5 ? 88 : 76}%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };
    const onResize = () => {
      seed();
      if (reduce) draw(0);
    };

    seed();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className={`c-sky c-space c-space-${variant}`} aria-hidden>
      <div className="c-space-planet" />
      <canvas ref={ref} className="c-space-particles" />
    </div>
  );
}
