"use client";

import { useState } from "react";
import { CheckCircle2, Globe2 } from "lucide-react";

import { TechBadge } from "@/components/site/TechBadge";
import type { PortfolioCategory, PortfolioProject } from "@/content/case-studies";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | PortfolioCategory> = [
  "All",
  "Hospitality & Tourism",
  "Healthcare & Blockchain",
  "Automotive Marketplaces",
  "FinTech & Accounting",
  "Custom E-Commerce",
  "AI Bots & Automation",
  "SEO, Marketing & Branding",
];

export function PortfolioClient({
  projects,
  selectedCategory,
  onSelectCategory,
}: {
  projects: PortfolioProject[];
  selectedCategory?: "All" | PortfolioCategory;
  onSelectCategory?: (cat: "All" | PortfolioCategory) => void;
}) {
  const [internalCat, setInternalCat] = useState<"All" | PortfolioCategory>("All");
  const activeCategory = selectedCategory ?? internalCat;
  const setCategory = onSelectCategory ?? setInternalCat;

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Niche Filter Pills */}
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
              onClick={() => setCategory(cat)}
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
                  isActive ? "bg-white/20 text-white" : "bg-surface text-muted-foreground",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Niche-Grouped Project Cards (No Logo Clutter) */}
      <ul className="mt-10 grid gap-6 lg:grid-cols-2">
        {filtered.map((project) => (
          <li
            key={project.id}
            id={project.id}
            className="flex flex-col rounded-3xl border border-border bg-surface p-7 shadow-card sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className="eyebrow rounded-full border border-border bg-card px-3 py-1 text-[0.68rem] text-brand-strong">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Globe2 className="size-3.5 text-brand-strong" aria-hidden="true" />
                <span>{project.region}</span>
              </span>
            </div>

            <p className="mt-4 font-mono text-xs font-medium text-brand-strong">
              {project.projectType}
            </p>

            <h3 className="mt-2 text-2xl leading-snug font-medium text-foreground">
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
