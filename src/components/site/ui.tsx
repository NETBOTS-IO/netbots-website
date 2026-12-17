import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { DarkPanelWatermark } from "./NetworkLogoMark";

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";

const btnBase =
  "group inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-base font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60";

export const btn = {
  light: cn(
    btnBase,
    "bg-background text-foreground shadow-card hover:-translate-y-0.5 hover:bg-[#eef3ff] hover:text-foreground hover:shadow-lg",
  ),
  dark: cn(
    btnBase,
    "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-ink hover:text-ink-foreground hover:shadow-lg",
  ),
  outline: cn(
    btnBase,
    "border border-ink-border text-ink-foreground hover:-translate-y-0.5 hover:bg-ink-raised hover:text-ink-foreground",
  ),
};

export function BtnArrow() {
  return (
    <ArrowUpRight
      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow text-muted-foreground", className)}>{children}</p>;
}

export function PageHero({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <section className="ink-glow relative overflow-hidden text-ink-foreground">
      <DarkPanelWatermark />
      <div className={cn(container, "relative z-10 pt-28 pb-12 sm:pt-34 sm:pb-16")}>
        <Reveal y={16}>
          <p className="eyebrow text-brand">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            {title} {accent ? <span className="text-brand">{accent}</span> : null}
          </h1>
          {children ? (
            <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">{children}</div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  text,
  ctaLabel = "Book Your Free Architecture Audit",
  ctaHref = "/audit",
}: {
  title: string;
  text?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="px-2 py-3 sm:px-4">
      <Reveal>
        <div className="ink-glow relative overflow-hidden rounded-3xl text-ink-foreground">
          <DarkPanelWatermark />
          <div
            className={cn(
              container,
              "relative z-10 flex flex-col gap-8 py-14 sm:py-20 lg:flex-row lg:items-end lg:justify-between",
            )}
          >
            <div className="max-w-2xl">
              <h2 className="text-3xl leading-tight sm:text-4xl">{title}</h2>
              {text ? <p className="mt-4 text-lg text-ink-muted">{text}</p> : null}
            </div>
            <Link href={ctaHref} className={cn(btn.light, "self-start lg:self-auto")}>
              <BtnArrow />
              {ctaLabel}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
