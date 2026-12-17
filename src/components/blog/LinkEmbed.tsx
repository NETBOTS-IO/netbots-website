import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Globe, PlayCircle } from "lucide-react";
import { YouTubeEmbed, getYouTubeId } from "./YouTubeEmbed";

interface LinkEmbedProps {
  url: string;
  title?: string;
  caption?: string;
}

function getEmbedTarget(
  rawUrl: string,
): { kind: "youtube" | "video" | "iframe" | "card"; embedUrl?: string; provider?: string } {
  if (!rawUrl) return { kind: "card" };
  const url = rawUrl.trim();

  if (getYouTubeId(url)) {
    return { kind: "youtube" };
  }

  // Direct video files (.mp4, .webm, .ogg)
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: "video", embedUrl: url };
  }

  // Vimeo: https://vimeo.com/123456789
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch) {
    return {
      kind: "iframe",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      provider: "Vimeo",
    };
  }

  // Loom: https://www.loom.com/share/<id>
  const loomMatch = url.match(/loom\.com\/share\/([a-zA-Z0-9]+)/i);
  if (loomMatch) {
    return {
      kind: "iframe",
      embedUrl: `https://www.loom.com/embed/${loomMatch[1]}`,
      provider: "Loom",
    };
  }

  // CodePen: https://codepen.io/<user>/pen/<id>
  const codepenMatch = url.match(/codepen\.io\/([^/]+)\/pen\/([a-zA-Z0-9]+)/i);
  if (codepenMatch) {
    return {
      kind: "iframe",
      embedUrl: `https://codepen.io/${codepenMatch[1]}/embed/${codepenMatch[2]}?default-tab=result`,
      provider: "CodePen",
    };
  }

  // Figma: https://www.figma.com/file/... or /design/...
  if (/figma\.com\/(file|design|proto)\//i.test(url)) {
    return {
      kind: "iframe",
      embedUrl: `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`,
      provider: "Figma",
    };
  }

  // Google Maps embed URL
  if (/google\.com\/maps\/embed/i.test(url)) {
    return {
      kind: "iframe",
      embedUrl: url,
      provider: "Google Maps",
    };
  }

  return { kind: "card" };
}

export function LinkEmbed({ url, title, caption }: LinkEmbedProps) {
  if (!url) return null;
  const target = getEmbedTarget(url);

  if (target.kind === "youtube") {
    return <YouTubeEmbed url={url} title={title} caption={caption} />;
  }

  if (target.kind === "video" && target.embedUrl) {
    return (
      <figure className="my-8 w-full">
        <div className="overflow-hidden rounded-2xl border border-border bg-ink-deep shadow-card">
          <video controls preload="metadata" className="aspect-video w-full">
            <source src={target.embedUrl} />
          </video>
        </div>
        {caption || title ? (
          <figcaption className="mt-3 text-center text-sm italic text-muted-foreground">
            {caption || title}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (target.kind === "iframe" && target.embedUrl) {
    return (
      <figure className="my-8 w-full">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink-deep shadow-card">
          <iframe
            src={target.embedUrl}
            title={title || `${target.provider} Embed`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 size-full border-0"
          />
        </div>
        {caption || title ? (
          <figcaption className="mt-3 text-center text-sm italic text-muted-foreground">
            {caption || title}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  const trimmedUrl = url.trim();
  const isInternal = trimmedUrl.startsWith("/") || trimmedUrl.startsWith("https://netbots.io");
  const internalHref = trimmedUrl.startsWith("https://netbots.io")
    ? trimmedUrl.replace("https://netbots.io", "") || "/"
    : trimmedUrl;

  let hostname = trimmedUrl;
  try {
    hostname = new URL(trimmedUrl, "https://netbots.io").hostname.replace(/^www\./, "");
  } catch {}

  const content = (
    <>
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
          {/youtube|youtu\.be|vimeo|loom/i.test(trimmedUrl) ? (
            <PlayCircle className="size-5" aria-hidden="true" />
          ) : (
            <Globe className="size-5" aria-hidden="true" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="eyebrow truncate text-[0.68rem] text-brand-strong">{hostname}</p>
          <p className="mt-0.5 truncate text-base font-medium text-foreground group-hover:text-brand-strong">
            {title || trimmedUrl}
          </p>
          {caption && title ? (
            <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{caption}</p>
          ) : null}
        </div>
      </div>
      {isInternal ? (
        <ArrowUpRight className="size-4 shrink-0 text-brand-strong transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      ) : (
        <ExternalLink className="size-4 shrink-0 text-brand-strong" aria-hidden="true" />
      )}
    </>
  );

  const cardClass =
    "group my-6 flex w-full min-w-0 items-center justify-between gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-xs transition-colors hover:border-brand-strong/40 hover:bg-card";

  if (isInternal) {
    return (
      <Link href={internalHref} className={cardClass}>
        {content}
      </Link>
    );
  }

  return (
    <a href={trimmedUrl} target="_blank" rel="noopener noreferrer" className={cardClass}>
      {content}
    </a>
  );
}
