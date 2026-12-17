"use client";

import { usePathname } from "next/navigation";
import { NetworkLogoMark } from "./NetworkLogoMark";

/**
 * Ultra-subtle GPU-composited ambient page watermark rendered across public pages
 * (skipped inside Sanity Studio). Uses pure CSS transform/opacity breathing with
 * minimal DOM nodes so main-thread and paint cost stay near zero.
 */
export function SiteWatermark() {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      <div className="absolute -right-24 -top-16 text-[#1E2876] opacity-[0.032] [mask-image:radial-gradient(circle_at_center,black_20%,transparent_74%)] sm:-right-16 sm:-top-12">
        <NetworkLogoMark className="watermark-breathe size-[22rem] sm:size-[30rem] lg:size-[36rem]" />
      </div>

      <div className="hidden sm:block absolute -bottom-24 -left-20 text-[#0036AB] opacity-[0.025] [mask-image:radial-gradient(circle_at_center,black_20%,transparent_74%)]">
        <NetworkLogoMark
          className="watermark-breathe size-[24rem] lg:size-[30rem]"
        />
      </div>
    </div>
  );
}
