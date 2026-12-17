import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import { ExternalLink, Info, Quote } from "lucide-react";

import { urlForImage } from "@/lib/sanity/image";
import { CodeBlock } from "./CodeBlock";
import { LinkEmbed } from "./LinkEmbed";
import { YouTubeEmbed } from "./YouTubeEmbed";
import { normalizePortableText, parseInlineMarkdown } from "./normalizePortableText";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

function extractStandaloneUrl(value: any): string | null {
  if (!value || !Array.isArray(value.children) || value.children.length !== 1) return null;
  const child = value.children[0];
  const text = typeof child?.text === "string" ? child.text.trim() : "";
  if (/^https?:\/\/\S+$/i.test(text)) {
    return text;
  }
  if (Array.isArray(value.markDefs) && value.markDefs.length === 1 && child?.marks?.length === 1) {
    const def = value.markDefs.find((m: any) => m._key === child.marks[0] && m._type === "link");
    if (def?.href && /^https?:\/\/\S+$/i.test(def.href) && text === def.href) {
      return def.href;
    }
  }
  return null;
}

function TableCellText({ text }: { text: string }) {
  const { children, markDefs } = parseInlineMarkdown(text);
  const block = [
    {
      _key: "cell-block",
      _type: "block",
      style: "normal",
      markDefs,
      children,
    },
  ];
  return (
    <PortableText
      value={block}
      components={{
        block: {
          normal: ({ children: cellChildren }) => <>{cellChildren}</>,
        },
        marks: portableTextComponents.marks,
      }}
    />
  );
}

export const portableTextComponents: PortableTextComponents = {
  types: {
    youtube: ({ value }) => (
      <YouTubeEmbed url={value?.url} title={value?.title} caption={value?.caption} />
    ),
    embed: ({ value }) => (
      <LinkEmbed url={value?.url || value?.href} title={value?.title} caption={value?.caption} />
    ),
    linkEmbed: ({ value }) => (
      <LinkEmbed url={value?.url || value?.href} title={value?.title} caption={value?.caption} />
    ),
    video: ({ value }) => (
      <LinkEmbed url={value?.url || value?.asset?.url} title={value?.title} caption={value?.caption} />
    ),
    callout: ({ value }) => {
      if (!value?.text && !value?.body) return null;
      return (
        <aside className="my-7 flex gap-3.5 rounded-2xl border border-brand-strong/20 bg-brand-soft/60 p-5 text-foreground">
          <Info className="mt-0.5 size-5 shrink-0 text-brand-strong" aria-hidden="true" />
          <div className="min-w-0 text-sm leading-relaxed">
            {value.title ? <p className="mb-1 font-semibold text-foreground">{value.title}</p> : null}
            <p className="whitespace-pre-line text-muted-foreground">{value.text || value.body}</p>
          </div>
        </aside>
      );
    },
    divider: () => <hr className="my-10 border-border" />,
    hr: () => <hr className="my-10 border-border" />,
    table: ({ value }) => {
      const rows = Array.isArray(value?.rows) ? value.rows : [];
      if (rows.length === 0) return null;
      const [head, ...rest] = rows;
      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-border bg-card shadow-card">
          <table className="w-full min-w-[540px] text-left text-sm">
            {Array.isArray(head?.cells) ? (
              <thead className="border-b border-border bg-surface text-xs uppercase tracking-wider text-foreground">
                <tr>
                  {head.cells.map((cell: string, idx: number) => (
                    <th key={idx} className="px-5 py-4 font-semibold">
                      <TableCellText text={String(cell ?? "")} />
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody className="divide-y divide-border">
              {rest.map((row: any, rIdx: number) => (
                <tr key={rIdx} className="transition-colors hover:bg-surface/60">
                  {(row.cells || []).map((cell: string, cIdx: number) => (
                    <td
                      key={cIdx}
                      className="px-5 py-3.5 align-top leading-relaxed text-muted-foreground"
                    >
                      <TableCellText text={String(cell ?? "")} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
    code: ({ value }) => {
      if (!value?.code) return null;
      return <CodeBlock code={value.code} language={value.language} filename={value.filename} />;
    },
    image: ({ value }) => {
      const resolvedUrl = value?.url || value?.asset?.url || urlForImage(value);
      if (!resolvedUrl) return null;
      const src = typeof resolvedUrl === "string" ? resolvedUrl : resolvedUrl.url();

      return (
        <figure className="my-8 w-full">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
            <Image
              src={src}
              alt={value?.alt || "NetBots Article Illustration"}
              width={1200}
              height={675}
              sizes="(max-width: 1024px) 100vw, 780px"
              className="h-auto max-h-[38rem] w-full object-contain"
            />
          </div>
          {value?.caption ? (
            <figcaption className="mt-3 text-center text-sm italic text-muted-foreground">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }) => {
      const id = slugify(extractText(children));
      return (
        <h2
          id={id}
          className="mt-12 mb-4 scroll-mt-28 border-b border-border/80 pb-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.85rem]"
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }) => {
      const id = slugify(extractText(children));
      return (
        <h3
          id={id}
          className="mt-9 mb-3 flex scroll-mt-28 items-center gap-3 font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl"
        >
          <span className="h-5 w-1 shrink-0 rounded-full bg-brand-strong" aria-hidden="true" />
          <span>{children}</span>
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4 className="mt-6 mb-2.5 font-display text-lg font-semibold text-foreground">
        {children}
      </h4>
    ),
    normal: ({ children, value }) => {
      const standaloneUrl = extractStandaloneUrl(value);
      if (standaloneUrl) {
        return <LinkEmbed url={standaloneUrl} />;
      }

      return (
        <p className="mb-5 whitespace-pre-line break-words text-[1.05rem] leading-[1.8] text-muted-foreground">
          {children}
        </p>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="my-8 flex gap-4 rounded-r-2xl border-l-4 border-brand-strong bg-surface px-6 py-5 text-foreground shadow-xs">
        <Quote className="mt-1 size-5 shrink-0 text-brand-strong/70" aria-hidden="true" />
        <div className="min-w-0 font-display text-lg leading-relaxed italic text-foreground">
          {children}
        </div>
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-5 list-disc space-y-2.5 pl-6 text-[1.04rem] leading-relaxed text-muted-foreground marker:text-brand-strong">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-5 list-decimal space-y-2.5 pl-6 text-[1.04rem] leading-relaxed text-muted-foreground marker:font-semibold marker:text-brand-strong">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
    number: ({ children }) => <li className="pl-1">{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }) => <em className="italic text-foreground/90">{children}</em>,
    underline: ({ children }) => <span className="underline underline-offset-4">{children}</span>,
    "strike-through": ({ children }) => <s className="line-through opacity-75">{children}</s>,
    link: ({ children, value }) => {
      const href = (value?.href || "#").trim();
      const isInternal =
        href.startsWith("/") || href.startsWith("#") || href.startsWith("https://netbots.io");
      const linkClass =
        "inline-flex items-baseline gap-1 font-medium text-brand-strong underline decoration-brand-strong/40 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary break-words";

      if (isInternal) {
        const cleanHref = href.startsWith("https://netbots.io")
          ? href.replace("https://netbots.io", "") || "/"
          : href;
        return (
          <Link href={cleanHref} className={linkClass}>
            <span>{children}</span>
          </Link>
        );
      }

      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <span>{children}</span>
          <ExternalLink className="mb-0.5 inline size-3 shrink-0 opacity-75" aria-hidden="true" />
        </a>
      );
    },
    code: ({ children }) => (
      <code className="rounded-md bg-surface px-1.5 py-0.5 font-mono text-[0.88em] text-foreground ring-1 ring-border">
        {children}
      </code>
    ),
  },
};

interface PortableTextRendererProps {
  value: any;
}

export function PortableTextRenderer({ value }: PortableTextRendererProps) {
  if (!value) return null;
  const normalized = normalizePortableText(value);
  return <PortableText value={normalized} components={portableTextComponents} />;
}
