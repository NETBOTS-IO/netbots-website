import React from "react";

export function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

interface YouTubeEmbedProps {
  url: string;
  title?: string;
  caption?: string;
}

export function YouTubeEmbed({ url, title, caption }: YouTubeEmbedProps) {
  const videoId = getYouTubeId(url);

  if (!videoId) {
    return (
      <div className="my-7 rounded-2xl border border-dashed border-border bg-surface p-5 text-center text-sm text-muted-foreground">
        Invalid YouTube URL:{" "}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand-strong underline underline-offset-2 break-all"
        >
          {url}
        </a>
      </div>
    );
  }

  return (
    <figure className="my-8 w-full">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink-deep shadow-card">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
          title={title || "Embedded YouTube Video - NetBots Insights"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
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
