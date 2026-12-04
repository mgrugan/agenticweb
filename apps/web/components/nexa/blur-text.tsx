"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Words drift in from a soft blur, one after another (Framer Motion). */
export function BlurText({
  text,
  gradient,
  as = "h1",
  className,
  delay = 0,
  stagger = 0.07,
  inView = false,
}: {
  text: string;
  /** Optional trailing words rendered with the brand gradient. */
  gradient?: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate when scrolled into view instead of on load. */
  inView?: boolean;
}) {
  const Tag = as as "h1";
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const hidden = reduce ? { opacity: 1 } : { opacity: 0, filter: "blur(12px)", y: 14 };
  const shown = { opacity: 1, filter: "blur(0px)", y: 0, transitionEnd: { filter: "none" } };
  const trigger = inView ? { whileInView: shown, viewport: { once: true, amount: 0.6 } } : { animate: shown };
  const t = (i: number) => ({ duration: 0.8, ease: EASE, delay: delay + i * stagger });

  return (
    <Tag className={className} aria-label={gradient ? `${text} ${gradient}` : text}>
      {words.map((w, i) => (
        <motion.span key={i} aria-hidden className="n-word" initial={hidden} {...trigger} transition={t(i)}>
          {w}
          {i < words.length - 1 || gradient ? " " : ""}
        </motion.span>
      ))}
      {gradient ? (
        <motion.span aria-hidden className="n-word n-grad" initial={hidden} {...trigger} transition={t(words.length)}>
          {gradient}
        </motion.span>
      ) : null}
    </Tag>
  );
}

/** Any block fading up out of a blur when it scrolls into view. */
export function BlurIn({ children, className, delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "p" | "section" }) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, filter: "blur(10px)", y: 16 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0, transitionEnd: { filter: "none" } }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}
