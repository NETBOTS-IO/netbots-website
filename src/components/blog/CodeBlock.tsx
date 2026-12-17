"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-ink-border bg-ink-deep shadow-card">
      <div className="flex items-center justify-between gap-3 border-b border-ink-border bg-ink-raised px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
          <Terminal className="size-3.5 text-brand" aria-hidden="true" />
          <span>{filename || language || "code"}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-ink-border bg-ink/70 px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:border-brand/50 hover:text-ink-foreground"
        >
          {copied ? (
            <>
              <Check className="size-3 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto p-5 font-mono text-[0.875rem] leading-[1.7] text-ink-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}
