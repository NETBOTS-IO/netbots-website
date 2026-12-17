"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { slugify } from "./PortableTextRenderer";
import { normalizePortableText } from "./normalizePortableText";

interface Heading {
  id: string;
  text: string;
  level: number;
}

export function extractHeadings(body: any[]): Heading[] {
  if (!Array.isArray(body)) return [];
  const normalized = normalizePortableText(body);
  const headings: Heading[] = [];

  normalized.forEach((block) => {
    if (block._type === "block" && ["h2", "h3"].includes(block.style)) {
      const text = block.children?.map((c: any) => c.text).join("") || "";
      if (text.trim()) {
        headings.push({
          id: slugify(text),
          text,
          level: block.style === "h2" ? 2 : 3,
        });
      }
    }
  });

  return headings;
}

export function TableOfContents({ body }: { body: any[] }) {
  const headings = extractHeadings(body);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -60% 0px" },
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-2xl border border-border bg-surface p-6"
    >
      <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
        <List className="size-4 text-brand-strong" aria-hidden="true" />
        <span>On This Page</span>
      </div>

      <ul className="space-y-2.5">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li key={heading.id} className={heading.level === 3 ? "pl-3.5" : undefined}>
              <a
                href={`#${heading.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(heading.id);
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                    setActiveId(heading.id);
                  }
                }}
                className={cn(
                  "flex items-start gap-1.5 text-sm leading-snug transition-colors",
                  isActive
                    ? "font-semibold text-brand-strong"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive ? (
                  <ChevronRight className="mt-0.5 size-3.5 shrink-0 text-brand-strong" aria-hidden="true" />
                ) : null}
                <span>{heading.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
