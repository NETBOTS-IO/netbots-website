"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ClientLogo = {
  key: string;
  name: string;
  logo: string;
};

export function ClientLogosSlider({ clients }: { clients: ClientLogo[] }) {
  const [paused, setPaused] = useState(false);

  const half = Math.ceil(clients.length / 2);
  const row1 = clients.slice(0, half);
  const row2 = clients.slice(half);

  return (
    <div
      className="relative mt-10 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20" />

      {/* Row 1 */}
      <div className="overflow-hidden py-2">
        <div className={`marquee-track-left gap-4 ${paused ? "marquee-paused" : ""}`}>
          {[...row1, ...row1].map((c, idx) => {
            const isClone = idx >= row1.length;
            return (
              <div
                key={`${c.key}-r1-${idx}`}
                title={isClone ? undefined : c.name}
                aria-hidden={isClone ? "true" : undefined}
                className="group flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-surface/60 px-5 py-3 transition-all hover:border-brand/40 hover:bg-card hover:shadow-card"
              >
                <img
                  src={c.logo}
                  alt={isClone ? "" : `${c.name} logo`}
                  loading="lazy"
                  width={120}
                  height={40}
                  className="h-9 w-28 object-contain mix-blend-multiply grayscale opacity-80 transition duration-200 group-hover:grayscale-0 group-hover:opacity-100"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2 */}
      <div className="mt-2 overflow-hidden py-2">
        <div className={`marquee-track-right gap-4 ${paused ? "marquee-paused" : ""}`}>
          {[...row2, ...row2].map((c, idx) => {
            const isClone = idx >= row2.length;
            return (
              <div
                key={`${c.key}-r2-${idx}`}
                title={isClone ? undefined : c.name}
                aria-hidden={isClone ? "true" : undefined}
                className="group flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-surface/60 px-5 py-3 transition-all hover:border-brand/40 hover:bg-card hover:shadow-card"
              >
                <img
                  src={c.logo}
                  alt={isClone ? "" : `${c.name} logo`}
                  loading="lazy"
                  width={120}
                  height={40}
                  className="h-9 w-28 object-contain mix-blend-multiply grayscale opacity-80 transition duration-200 group-hover:grayscale-0 group-hover:opacity-100"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2 text-xs font-mono text-muted-foreground">
        <ChevronLeft className="size-3.5" aria-hidden="true" />
        <span>Hover to pause</span>
        <ChevronRight className="size-3.5" aria-hidden="true" />
      </div>
    </div>
  );
}
