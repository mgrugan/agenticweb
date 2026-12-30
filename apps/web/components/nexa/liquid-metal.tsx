"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import Link from "next/link";
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Pill button. By default it is one solid colour. With `chrome` it gets a WebGL liquid-metal
 * shader (Paper Shaders) that shows as a 2px rim, with a speed-up on hover/press.
 * Renders a Next <Link> when `href` is set, otherwise a <button>. Sizes to its label.
 */
export function LiquidMetal({
  children,
  href,
  onClick,
  type = "button",
  disabled,
  icon = false,
  size = "md",
  className = "",
  chrome = false,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Round icon-only variant. */
  icon?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Liquid-chrome rim. Off by default: the button is one solid colour. */
  chrome?: boolean;
  "aria-label"?: string;
}) {
  const shaderRef = useRef<HTMLSpanElement>(null);
  const mount = useRef<ShaderMount | null>(null);
  const hovered = useRef(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const rippleId = useRef(0);

  useEffect(() => {
    const el = shaderRef.current;
    if (!chrome || !el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    try {
      mount.current = new ShaderMount(
        el,
        liquidMetalFragmentShader,
        {
          u_colorBack: [0, 0, 0, 0],
          u_colorTint: [1, 1, 1, 1],
          u_isImage: false,
          u_repetition: 3,
          u_softness: 0.35,
          // Low dispersion: the metal stays silver, colour comes from the brand tint in CSS.
          u_shiftRed: 0.08,
          u_shiftBlue: 0.12,
          u_distortion: 0,
          u_contour: 0,
          u_angle: 45,
          u_shape: 0,
          u_fit: 0,
          u_scale: 8,
          u_rotation: 0,
          u_originX: 0.5,
          u_originY: 0.5,
          u_offsetX: 0.1,
          u_offsetY: -0.1,
          u_worldWidth: 0,
          u_worldHeight: 0,
        },
        undefined,
        reduce ? 0 : 0.6,
      );
    } catch {
      el.classList.add("lm-fallback"); // no WebGL: CSS chrome takes over
    }
    // Pause when offscreen to save GPU.
    const io = new IntersectionObserver(([e]) => mount.current?.setSpeed(e?.isIntersecting && !reduce ? (hovered.current ? 1 : 0.6) : 0));
    io.observe(el);
    return () => {
      io.disconnect();
      mount.current?.dispose();
      mount.current = null;
    };
  }, [chrome]);

  const speed = (v: number) => {
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) mount.current?.setSpeed(v);
  };

  function handleClick(e: MouseEvent<HTMLElement>) {
    speed(2.4);
    setTimeout(() => speed(hovered.current ? 1 : 0.6), 300);
    const r = e.currentTarget.getBoundingClientRect();
    const ripple = { x: e.clientX - r.left, y: e.clientY - r.top, id: rippleId.current++ };
    setRipples((p) => [...p, ripple]);
    setTimeout(() => setRipples((p) => p.filter((x) => x.id !== ripple.id)), 600);
    onClick?.();
  }

  const handlers = {
    onClick: handleClick,
    onMouseEnter: () => {
      hovered.current = true;
      speed(1);
    },
    onMouseLeave: () => {
      hovered.current = false;
      setPressed(false);
      speed(0.6);
    },
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false),
  };

  const cls = `lm lm-${size} ${chrome ? "" : "lm-solid"} ${icon ? "lm-icon" : ""} ${pressed ? "pressed" : ""} ${className}`;
  const inner = (
    <>
      {chrome ? <span ref={shaderRef} className="lm-shader" aria-hidden /> : null}
      <span className="lm-body" aria-hidden />
      <span className="lm-label">{children}</span>
      {ripples.map((r) => (
        <span key={r.id} className="lm-ripple" style={{ left: r.x, top: r.y }} aria-hidden />
      ))}
    </>
  );

  return href ? (
    <Link href={href} className={cls} aria-label={ariaLabel} {...handlers}>
      {inner}
    </Link>
  ) : (
    <button type={type} className={cls} disabled={disabled} aria-label={ariaLabel} {...handlers}>
      {inner}
    </button>
  );
}
