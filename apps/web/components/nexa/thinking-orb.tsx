"use client";

import dynamic from "next/dynamic";

const Globe = dynamic(() => import("@/components/ui/globe").then((m) => m.Globe), { ssr: false });

/** Tesseract's "working" indicator: a small spinning globe of points with a status line. */
export function ThinkingOrb({ label = "Tesseract is working…", detail }: { label?: string; detail?: string }) {
  return (
    <div className="n-think" role="status" aria-live="polite">
      <div className="n-think-orb" aria-hidden>
        <Globe dots={900} speed={1.1} size={0.05} theme="dark" />
      </div>
      <div>
        <p className="n-think-label">{label}</p>
        {detail ? <p className="c-muted c-small">{detail}</p> : null}
      </div>
    </div>
  );
}
