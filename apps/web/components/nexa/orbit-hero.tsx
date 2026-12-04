"use client";

import dynamic from "next/dynamic";
import type { LucideIcon } from "lucide-react";
import { BookOpen, CalendarDays, CloudSun, Coins, Landmark, Languages, MapPin, Search, ShoppingBag } from "lucide-react";
import type React from "react";

// three.js renders only in the browser.
const Globe = dynamic(() => import("@/components/ui/globe").then((m) => m.Globe), { ssr: false });

type OrbitIcon = { icon: LucideIcon; label: string; angle: number };

/** The kinds of actions Nexa serves today, orbiting the web. */
const orbits: Array<{ size: string; duration: number; icons: OrbitIcon[] }> = [
  {
    size: "w-110 h-110 md:w-180 md:h-180",
    duration: 18,
    icons: [
      { icon: MapPin, label: "Places & maps", angle: -60 },
      { icon: CalendarDays, label: "Holidays & dates", angle: 0 },
      { icon: Landmark, label: "Public records", angle: 60 },
    ],
  },
  {
    size: "w-150 h-150 md:w-220 md:h-220",
    duration: 24,
    icons: [
      { icon: Coins, label: "Money & markets", angle: 0 },
      { icon: Languages, label: "Words & language", angle: -90 },
    ],
  },
  {
    size: "w-180 h-180 md:w-265 md:h-265",
    duration: 30,
    icons: [
      { icon: Search, label: "Search", angle: -60 },
      { icon: ShoppingBag, label: "Shopping", angle: 0 },
      { icon: CloudSun, label: "Weather", angle: 60 },
    ],
  },
];

export function OrbitHero() {
  return (
    <div className="nexa-orbit relative w-full h-110 md:h-160 overflow-hidden flex justify-center" aria-hidden>
      <style>{`
        @keyframes orbit-cw { from { transform: rotate(var(--start-angle)) } to { transform: rotate(calc(var(--start-angle) + 360deg)) } }
        @keyframes orbit-ccw { from { transform: rotate(var(--start-angle)) } to { transform: rotate(calc(var(--start-angle) - 360deg)) } }
        @keyframes counter-cw { from { transform: rotate(var(--counter-offset, 0deg)) } to { transform: rotate(calc(var(--counter-offset, 0deg) - 360deg)) } }
        @keyframes counter-ccw { from { transform: rotate(var(--counter-offset, 0deg)) } to { transform: rotate(calc(var(--counter-offset, 0deg) + 360deg)) } }
        @media (prefers-reduced-motion: reduce) { .nexa-orbit * { animation-play-state: paused !important; } }
      `}</style>

      {/* Centre: the dotted globe */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[30%] aspect-square pointer-events-none w-90 md:w-160 z-10 nexa-globe">
        <Globe dots={2600} speed={0.35} size={0.05} theme="dark" scrollSpin={1} rings={false} color="#ffffff" />
      </div>

      {/* Orbiting rings */}
      {orbits.map((orbit, index) => {
        const isCW = index % 2 === 0;
        const orbitAnim = isCW ? "orbit-cw" : "orbit-ccw";
        const counterAnim = isCW ? "counter-cw" : "counter-ccw";
        const allIcons = [...orbit.icons, ...orbit.icons.map((ic) => ({ ...ic, angle: ic.angle + 180 }))];
        return (
          <div key={index} className={`nexa-ring absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[30%] rounded-full ${orbit.size}`}>
            {allIcons.map((ic, i) => {
              const Icon = ic.icon;
              return (
                <div
                  key={i}
                  className="absolute top-0 left-1/2 h-1/2 -ml-8 origin-bottom flex flex-col justify-start items-center"
                  style={{ "--start-angle": `${ic.angle}deg`, animation: `${orbitAnim} ${orbit.duration}s linear infinite` } as React.CSSProperties}
                >
                  <div
                    className="nexa-node -mt-8 relative z-10"
                    title={ic.label}
                    style={{ "--counter-offset": `${-ic.angle}deg`, animation: `${counterAnim} ${orbit.duration}s linear infinite` } as React.CSSProperties}
                  >
                    <Icon className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.6} />
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
