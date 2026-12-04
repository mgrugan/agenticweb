"use client";

import dynamic from "next/dynamic";

// three.js renders only in the browser.
const Globe = dynamic(() => import("@/components/ui/globe").then((m) => m.Globe), { ssr: false });

/** Hero centrepiece: a bright dotted globe that turns as the page scrolls. */
export function OrbitHero() {
  return (
    <div className="nexa-orbit relative w-full h-110 md:h-160 overflow-hidden flex justify-center" aria-hidden>
      {/* Centre: the dotted globe */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[30%] aspect-square pointer-events-none w-90 md:w-160 z-10 nexa-globe">
        <Globe dots={2600} speed={0.35} size={0.05} theme="dark" scrollSpin={1} rings={false} color="#ffffff" />
      </div>
    </div>
  );
}
