"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

import { container } from "@/components/site/ui";
import { BlogPost } from "@/lib/sanity/types";
import { urlForImage } from "@/lib/sanity/image";
import { cn } from "@/lib/utils";
import { BlogCard } from "./BlogCard";

const categories = [
  "All Articles",
  "Web Architecture",
  "AI & Automation",
  "Tech Entrepreneurship",
];

export function BlogListClient({ initialPosts }: { initialPosts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");

  const featuredPost = initialPosts.find((p) => p.featured) || initialPosts[0];
  const otherPosts = initialPosts.filter((p) => p._id !== featuredPost?._id);

  const filteredPosts =
    selectedCategory === "All Articles"
      ? otherPosts
      : otherPosts.filter((p) => p.category === selectedCategory);

  const featuredSlug =
    typeof featuredPost?.slug === "string"
      ? featuredPost.slug
      : featuredPost?.slug?.current;

  const featuredImg =
    (featuredPost?.mainImage ? urlForImage(featuredPost.mainImage) : null) ||
    featuredPost?.mainImageUrl ||
    "/images/hero-bg.avif";

  const authorAvatar =
    featuredPost?.author?.avatarUrl ||
    (featuredPost?.author?.image ? urlForImage(featuredPost.author.image) : null) ||
    (featuredPost?.author?.avatar ? urlForImage(featuredPost.author.avatar) : null) ||
    "/images/saqlain-ceo.avif";

  return (
    <div className={cn(container, "py-12 sm:py-16")}>
      {/* Featured Article Spotlight */}
      {featuredPost ? (
        <section className="overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-card lg:grid lg:grid-cols-[1.1fr_1fr]">
          <Link href={`/blog/${featuredSlug}`} className="relative block aspect-[16/10] w-full overflow-hidden lg:aspect-auto">
            <Image
              src={featuredImg}
              alt={featuredPost.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </Link>
          <div className="flex flex-col justify-between p-7 sm:p-10">
            <div>
              <div className="eyebrow inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-raised/70 px-3 py-1 text-xs text-brand">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Featured Insight · {featuredPost.category}
              </div>
              <h2 className="mt-5 text-2xl leading-snug font-medium sm:text-3xl">
                <Link href={`/blog/${featuredSlug}`} className="transition-colors hover:text-brand">
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="mt-4 leading-relaxed text-ink-muted">{featuredPost.excerpt}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink-border pt-6">
              <div className="flex items-center gap-3">
                <div className="relative size-10 overflow-hidden rounded-full border border-ink-border">
                  <Image
                    src={authorAvatar}
                    alt={featuredPost.author?.name || "Author"}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-foreground">
                    {featuredPost.author?.name || "NetBots Team"}
                  </p>
                  <p className="font-mono text-xs text-ink-muted">
                    {new Date(featuredPost.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                    {featuredPost.estimatedReadTime ? ` · ${featuredPost.estimatedReadTime}` : ""}
                  </p>
                </div>
              </div>

              <Link
                href={`/blog/${featuredSlug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-background"
              >
                Read Article
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* Category Filter Pills */}
      <div className="mt-12 flex flex-wrap items-center gap-2.5">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-ink text-ink-foreground"
                  : "border border-border bg-surface text-muted-foreground hover:border-brand/50 hover:text-foreground",
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      {filteredPosts.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl bg-surface p-10 text-center text-muted-foreground">
          No articles found in this category yet. Check back soon or explore all articles.
        </div>
      )}
    </div>
  );
}
