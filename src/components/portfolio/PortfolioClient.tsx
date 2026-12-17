"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { TechBadge } from "@/components/site/TechBadge";
import type { PortfolioCategory, PortfolioProject } from "@/content/case-studies";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | PortfolioCategory> = [
  "All",
  "Healthcare & Pharmacy",
  "Tourism & Portals",
  "AI Bots & Automation",
  "Marketing & Sales Growth",
  "Software & Startups",
];

export function PortfolioClient({ projects }: { projects: PortfolioProject[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | PortfolioCategory>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-brand-strong bg-brand-strong text-brand-foreground shadow-xs"
                  : "border-border bg-card text-foreground hover:border-brand-strong/40 hover:bg-surface",
              )}
            >
              <span>{cat}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 font-mono text-[11px]",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-surface text-muted-foreground",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detailed Project Grid */}
      <ul className="mt-10 grid gap-6 lg:grid-cols-2">
        {filtered.map((project) => (
          <li
            key={project.id}
            id={project.id}
            className="flex flex-col rounded-3xl border border-border bg-surface p-7 shadow-card sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow rounded-full border border-border bg-card px-3 py-1 text-[0.68rem] text-brand-strong">
                {project.category}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.projectType}
              </span>
            </div>

            {project.logos.length > 0 ? (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {project.logos.map((logo) => (
                  <div
                    key={logo.name}
                    className="flex items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-1.5"
                    title={logo.name}
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      width={80}
                      height={28}
                      loading="lazy"
                      className="h-6 w-auto max-w-[4.5rem] object-contain"
                    />
                    <span className="text-xs font-medium text-foreground">{logo.name}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <h3 className="mt-5 text-2xl leading-snug font-medium text-foreground">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {project.summary}
            </p>

            <dl className="mt-6 space-y-4 border-t border-border/80 pt-5 text-sm">
              <div>
                <dt className="eyebrow text-[0.68rem] text-muted-foreground">Challenge</dt>
                <dd className="mt-1 leading-relaxed text-foreground">{project.challenge}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.68rem] text-brand-strong">What NetBots Built</dt>
                <dd className="mt-1 leading-relaxed text-foreground">{project.solution}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.68rem] text-muted-foreground">Outcome</dt>
                <dd className="mt-1 leading-relaxed text-foreground">{project.impact}</dd>
              </div>
            </dl>

            <div className="mt-6 rounded-2xl border border-border/80 bg-card p-4">
              <p className="eyebrow text-[0.68rem] text-muted-foreground">Key Deliverables</p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-foreground">
                    <CheckCircle2
                      className="mt-0.5 size-3.5 shrink-0 text-brand-strong"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {project.tech.map((t) => (
                <TechBadge key={t} name={t} />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
