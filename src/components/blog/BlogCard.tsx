import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";

import { BlogPost } from "@/lib/sanity/types";
import { urlForImage } from "@/lib/sanity/image";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const slug = typeof post.slug === "string" ? post.slug : post.slug?.current;
  const href = `/blog/${slug}`;

  const imageSrc =
    (post.mainImage ? urlForImage(post.mainImage) : null) ||
    post.mainImageUrl ||
    "/images/hero-bg.avif";

  const authorAvatar =
    post.author?.avatarUrl ||
    (post.author?.image ? urlForImage(post.author.image) : null) ||
    (post.author?.avatar ? urlForImage(post.author.avatar) : null) ||
    "/images/saqlain-ceo.avif";

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-transform duration-200 hover:-translate-y-1">
      <Link href={href} className="relative block aspect-video w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="eyebrow absolute top-4 left-4 rounded-full bg-ink/80 px-3 py-1 text-[0.68rem] text-ink-foreground backdrop-blur-sm">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" aria-hidden="true" />
            {formattedDate}
          </span>
          {post.estimatedReadTime ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {post.estimatedReadTime}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-xl leading-snug font-medium text-foreground">
          <Link href={href} className="transition-colors group-hover:text-brand-strong">
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2.5">
            <div className="relative size-8 overflow-hidden rounded-full border border-border">
              <Image
                src={authorAvatar}
                alt={post.author?.name || "Author"}
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <span className="text-xs font-medium text-foreground">
              {post.author?.name || "NetBots Team"}
            </span>
          </div>

          <Link
            href={href}
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-strong hover:text-primary"
          >
            Read
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
