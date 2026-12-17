"use client";

import { usePathname } from "next/navigation";
import { HeroLogoAnimation } from "./HeroLogoAnimation";

/**
 * Ultra-subtle animated ambient page watermark rendered across the whole website
 * (skipped inside Sanity Studio). Uses the same looping 18-node network animation
 * at very low opacity with radial edge feathering so it stays gentle and never
 * distracts from page content.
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
      {/* Upper-right animated watermark */}
      <div className="absolute -right-24 -top-16 size-[24rem] -rotate-12 opacity-[0.045] [mask-image:radial-gradient(circle_at_center,black_20%,transparent_74%)] sm:-right-16 sm:-top-12 sm:size-[34rem] lg:size-[40rem]">
        <HeroLogoAnimation variant="watermark" theme="light" />
      </div>

      {/* Lower-left animated watermark (staggered cycle for organic rhythm) */}
      <div className="absolute -bottom-24 -left-24 size-[22rem] rotate-12 opacity-[0.038] [mask-image:radial-gradient(circle_at_center,black_20%,transparent_74%)] sm:-bottom-16 sm:-left-16 sm:size-[28rem] lg:size-[34rem]">
        <HeroLogoAnimation variant="watermark" theme="light" initialDelayMs={4400} />
      </div>
    </div>
  );
}
