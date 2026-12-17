"use client";

import React, { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShareBarProps {
  title: string;
  url: string;
  variant?: "light" | "dark";
}

export function ShareBar({ title, url, variant = "light" }: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const pillClass =
    variant === "dark"
      ? "rounded-lg border border-ink-border bg-ink-raised/80 px-3 py-1.5 text-xs font-medium text-ink-foreground transition-colors hover:border-brand/60 hover:text-brand"
      : "rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-brand-strong/40 hover:text-brand-strong";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={cn(
          "mr-1 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider",
          variant === "dark" ? "text-ink-muted" : "text-muted-foreground",
        )}
      >
        <Share2 className="size-3.5" aria-hidden="true" />
        <span>Share</span>
      </span>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className={pillClass}
      >
        LinkedIn
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        className={pillClass}
      >
        X
      </a>

      <a
        href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
        className={pillClass}
      >
        WhatsApp
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          pillClass,
          "inline-flex cursor-pointer items-center gap-1.5",
          copied && "border-emerald-500/60 text-emerald-400",
        )}
      >
        {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Link2 className="size-3.5" aria-hidden="true" />}
        <span>{copied ? "Copied" : "Copy link"}</span>
      </button>
    </div>
  );
}
