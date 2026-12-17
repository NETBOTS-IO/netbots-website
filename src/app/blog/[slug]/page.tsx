import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BlogCard } from "@/components/blog/BlogCard";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";
import { cleanEmDashes } from "@/components/blog/normalizePortableText";
import { ShareBar } from "@/components/blog/ShareBar";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { DarkPanelWatermark } from "@/components/site/NetworkLogoMark";
import { CtaBand, Eyebrow, btn, container } from "@/components/site/ui";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getPostBySlug, getPostSlugs, getRelatedPosts } from "@/lib/sanity/client";
import { urlForImage } from "@/lib/sanity/image";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const entries = await getPostSlugs();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | NetBots Insights",
      description: "The requested engineering article or case study could not be located.",
    };
  }

  const title = post.seo?.metaTitle || `${post.title} | NetBots Insights`;
  const description = post.seo?.metaDescription || post.excerpt;
  const canonicalUrl = `https://netbots.io/blog/${slug}`;

  const featuredImg =
    (post.mainImage ? urlForImage(post.mainImage) : null) ||
    post.mainImageUrl ||
    "https://netbots.io/og-image.jpg";
  const imageUrl = featuredImg || "";

  return {
    title,
    description,
    keywords: post.seo?.keywords || post.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "NetBots",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: (post as any)._updatedAt || post.lastReviewedAt || post.publishedAt,
      authors: [post.author?.name || "Syed Saqlain Abbas"],
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.category, slug);
  const currentUrl = `https://netbots.io/blog/${slug}`;

  const featuredImg =
    (post.mainImage ? urlForImage(post.mainImage) : null) ||
    post.mainImageUrl ||
    "https://netbots.io/og-image.jpg";
  const imageUrl = featuredImg || "";

  const authorAvatar =
    post.author?.avatarUrl ||
    (post.author?.avatar ? urlForImage(post.author.avatar) : null) ||
    (post.author?.image ? urlForImage(post.author.image) : null) ||
    "/images/saqlain-ceo.avif";
  const authorAvatarUrl = authorAvatar || "/images/saqlain-ceo.avif";

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formattedUpdatedDate = post.lastReviewedAt
    ? new Date(post.lastReviewedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const youtubeBlock = Array.isArray(post.body)
    ? post.body.find((b: any) => b._type === "youtube" && b.url)
    : null;

  let youtubeVideoId = "";
  if (youtubeBlock?.url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = youtubeBlock.url.match(regExp);
    if (match && match[2].length === 11) {
      youtubeVideoId = match[2];
    }
  }

  const jsonLdArticle: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: imageUrl ? [imageUrl] : [],
    datePublished: post.publishedAt,
    dateModified: (post as any)._updatedAt || post.lastReviewedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author?.name || "Syed Saqlain Abbas",
      jobTitle: post.author?.role || "Founder & CEO",
      url: post.author?.linkedIn || "https://netbots.io",
    },
    publisher: {
      "@type": "Organization",
      name: "NetBots",
      url: "https://netbots.io",
      logo: {
        "@type": "ImageObject",
        url: "https://netbots.io/web-app-manifest-512x512.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": currentUrl,
    },
    keywords: post.seo?.keywords?.join(", ") || post.tags?.join(", "),
    ...(post.reviewedBy?.name && {
      reviewedBy: {
        "@type": "Person",
        name: post.reviewedBy.name,
        jobTitle: post.reviewedBy.role || "",
        description: post.reviewedBy.credentials || "",
        url: post.reviewedBy.linkedIn || "",
      },
    }),
    ...(post.citations &&
      post.citations.length > 0 && {
        citation: post.citations.map((c) => ({
          "@type": "CreativeWork",
          name: c.title,
          url: c.url,
          publisher: c.publisher ? { "@type": "Organization", name: c.publisher } : undefined,
          datePublished: c.year || undefined,
        })),
      }),
  };

  const jsonLdBreadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://netbots.io" },
      { "@type": "ListItem", position: 2, name: "Insights", item: "https://netbots.io/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: currentUrl },
    ],
  };

  const jsonLdFaq =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const jsonLdVideo =
    youtubeBlock && youtubeVideoId
      ? {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: youtubeBlock.title || post.title,
          description: youtubeBlock.caption || post.excerpt,
          thumbnailUrl: [
            `https://img.youtube.com/vi/${youtubeVideoId}/maxresdefault.jpg`,
            imageUrl,
          ],
          uploadDate: post.publishedAt,
          embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeVideoId}`,
        }
      : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />
      {jsonLdFaq ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      ) : null}
      {jsonLdVideo ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdVideo) }}
        />
      ) : null}

      <Header />

      <main>
        {/* Editorial Article Hero */}
        <section className="ink-glow relative overflow-hidden text-ink-foreground">
          <DarkPanelWatermark />
          <div className={cn(container, "relative z-10 pt-28 pb-12 sm:pt-34 sm:pb-16")}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-ink-muted"
            >
              <Link href="/" className="transition-colors hover:text-brand">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="transition-colors hover:text-brand">
                Insights
              </Link>
              <span>/</span>
              <span className="font-medium text-brand">{post.category}</span>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="eyebrow rounded-full border border-ink-border bg-ink-raised/80 px-3.5 py-1 text-[0.7rem] text-brand">
                {post.category}
              </span>
              {post.estimatedReadTime ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {post.estimatedReadTime}
                </span>
              ) : null}
            </div>

            <h1 className="mt-5 max-w-4xl text-3xl leading-[1.12] font-medium sm:text-4xl lg:text-5xl">
              {cleanEmDashes(post.title)}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-muted">
              {cleanEmDashes(post.excerpt)}
            </p>

            {/* Author, Dates & Share Row */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-ink-border pt-6">
              <div className="flex items-center gap-3.5">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-brand">
                  <Image
                    src={authorAvatarUrl}
                    alt={post.author?.name || "Author"}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-foreground">
                    {post.author?.name || "Syed Saqlain Abbas"}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5" aria-hidden="true" />
                      {formattedDate}
                    </span>
                    {formattedUpdatedDate ? (
                      <span>Updated {formattedUpdatedDate}</span>
                    ) : null}
                  </div>
                  {post.reviewedBy?.name ? (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                      <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        Reviewed by {post.reviewedBy.name}
                        {post.reviewedBy.credentials ? ` · ${post.reviewedBy.credentials}` : ""}
                      </span>
                    </p>
                  ) : null}
                </div>
              </div>

              <ShareBar title={post.title} url={currentUrl} variant="dark" />
            </div>
          </div>
        </section>

        {/* Featured Cover Image */}
        {imageUrl ? (
          <section className={cn(container, "pt-10 sm:pt-12")}>
            <figure className="mx-auto max-w-5xl">
              <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
                <Image
                  src={imageUrl}
                  alt={post.mainImage?.alt || post.title}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
              {post.mainImage?.caption ? (
                <figcaption className="mt-3 text-center text-sm italic text-muted-foreground">
                  {post.mainImage.caption}
                </figcaption>
              ) : null}
            </figure>
          </section>
        ) : null}

        {/* Two-Column Editorial Reading Layout */}
        <section className={cn(container, "py-12 sm:py-16")}>
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_21rem]">
            {/* Main Article Column */}
            <div className="min-w-0">
              {/* Key Takeaways / TL;DR */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 ? (
                <div className="mb-8 rounded-3xl border border-brand-strong/20 bg-brand-soft/50 p-6 sm:p-8">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-brand-strong">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    <span>Key Takeaways (TL;DR)</span>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {post.keyTakeaways.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-1 size-4 shrink-0 text-brand-strong"
                          aria-hidden="true"
                        />
                        <span>{cleanEmDashes(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* First-hand Experience Highlight */}
              {post.experienceHighlight ? (
                <div className="mb-9 flex items-start gap-3.5 rounded-2xl bg-ink p-5 text-ink-foreground shadow-card">
                  <BarChart3 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <p className="text-sm leading-relaxed font-medium text-ink-foreground/95 sm:text-base">
                    {cleanEmDashes(post.experienceHighlight)}
                  </p>
                </div>
              ) : null}

              {/* Rich PortableText Body */}
              <article className="min-w-0">
                <PortableTextRenderer value={post.body} />
              </article>

              {/* Tags */}
              {post.tags && post.tags.length > 0 ? (
                <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
                  <span className="eyebrow mr-1 text-xs text-muted-foreground">Topics:</span>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              {/* Technical Reviewer Card */}
              {post.reviewedBy?.name ? (
                <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-border border-l-4 border-l-brand-strong bg-surface p-6 sm:flex-row sm:items-start">
                  {post.reviewedBy.avatarUrl ? (
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-full border border-border">
                      <Image
                        src={post.reviewedBy.avatarUrl}
                        alt={post.reviewedBy.name}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <p className="eyebrow text-[0.68rem] text-muted-foreground">
                      Technically Reviewed By
                    </p>
                    <h3 className="mt-1 text-lg font-medium text-foreground">
                      {post.reviewedBy.name}
                    </h3>
                    {post.reviewedBy.role ? (
                      <p className="text-sm font-medium text-brand-strong">{post.reviewedBy.role}</p>
                    ) : null}
                    {post.reviewedBy.credentials ? (
                      <span className="mt-2 inline-block rounded-md bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-strong">
                        {post.reviewedBy.credentials}
                      </span>
                    ) : null}
                    {post.reviewedBy.bio ? (
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {post.reviewedBy.bio}
                      </p>
                    ) : null}
                    {post.reviewedBy.linkedIn ? (
                      <a
                        href={post.reviewedBy.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-strong hover:underline"
                      >
                        <span>LinkedIn Profile</span>
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {/* Interactive FAQ Accordion */}
              {post.faqs && post.faqs.length > 0 ? (
                <div className="mt-12">
                  <Eyebrow>Questions &amp; Answers</Eyebrow>
                  <h2 className="mt-2 text-2xl font-medium sm:text-3xl">
                    Frequently Asked Questions
                  </h2>
                  <Accordion
                    type="single"
                    collapsible
                    className="mt-5 rounded-2xl border border-border bg-surface px-6"
                  >
                    {post.faqs.map((faq, i) => (
                      <AccordionItem key={i} value={`faq-${i}`}>
                        <AccordionTrigger className="py-5 text-left font-display text-base font-medium sm:text-lg">
                          {cleanEmDashes(faq.question)}
                        </AccordionTrigger>
                        <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {cleanEmDashes(faq.answer)}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ) : null}

              {/* Authoritative Citations / References */}
              {post.citations && post.citations.length > 0 ? (
                <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    <BookOpen className="size-4 text-brand-strong" aria-hidden="true" />
                    <span>Authoritative Sources &amp; References</span>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {post.citations.map((citation, i) => (
                      <li key={i}>
                        <a
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 transition-colors hover:border-brand-strong/40"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground group-hover:text-brand-strong">
                              {citation.title}
                            </p>
                            {citation.publisher || citation.year ? (
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                {[citation.publisher, citation.year].filter(Boolean).join(" · ")}
                              </p>
                            ) : null}
                          </div>
                          <ExternalLink
                            className="size-4 shrink-0 text-brand-strong"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Written By Author Card */}
              <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-border bg-surface p-6 sm:flex-row sm:items-start sm:p-8">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-brand-strong">
                  <Image
                    src={authorAvatarUrl}
                    alt={post.author?.name || "Author"}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="eyebrow text-[0.68rem] text-brand-strong">Written By</p>
                  <h3 className="mt-1 text-xl font-medium text-foreground">
                    {post.author?.name || "Syed Saqlain Abbas"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {post.author?.role || "Founder & CEO, NetBots"}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {post.author?.bio ||
                      "Founder and Systems Architect at NetBots, engineering enterprise platforms, sub-second web applications, and autonomous AI systems."}
                  </p>
                  {post.author?.linkedIn ? (
                    <a
                      href={post.author.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-strong hover:underline"
                    >
                      <span>Connect on LinkedIn</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28">
              <TableOfContents body={post.body} />

              <div className="ink-glow rounded-2xl border border-ink-border p-6 text-ink-foreground shadow-card">
                <p className="eyebrow text-[0.68rem] text-brand">Free Audit</p>
                <h4 className="mt-2 text-lg font-medium">Build Enterprise Tech</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Need custom software, sub-second web architecture, or autonomous AI workflows for
                  your company?
                </p>
                <Link href="/audit" className={cn(btn.light, "mt-5 w-full text-sm")}>
                  <span>Schedule Architecture Audit</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-center gap-2 text-brand-strong">
                  <Sparkles className="size-4" aria-hidden="true" />
                  <span className="eyebrow text-[0.68rem] text-brand-strong">Masterclass</span>
                </div>
                <h4 className="mt-2 text-lg font-medium text-foreground">
                  The Founder Lab: 21-Day Program
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Learn full-stack systems, AI automation, client acquisition, and founder
                  leadership with Syed Saqlain Abbas.
                </p>
                <Link
                  href="/register/the-founder-lab-masterclass"
                  className={cn(btn.dark, "mt-5 w-full text-sm")}
                >
                  <span>Explore Cohort</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to all insights</span>
              </Link>
            </aside>
          </div>
        </section>

        {/* Related Insights */}
        {relatedPosts.length > 0 ? (
          <section className="border-t border-border bg-surface py-14 sm:py-20">
            <div className={container}>
              <Eyebrow>Keep Reading</Eyebrow>
              <h2 className="mt-3 text-2xl font-medium sm:text-3xl">Related Insights</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.slice(0, 3).map((relatedPost) => {
                  const relSlug =
                    typeof relatedPost.slug === "string"
                      ? relatedPost.slug
                      : relatedPost.slug?.current;
                  return <BlogCard key={relatedPost._id || relSlug} post={relatedPost} />;
                })}
              </div>
            </div>
          </section>
        ) : null}

        <CtaBand
          title="Have a Project or Automation Goal in Mind?"
          text="Book a free architecture audit with our engineering and growth leads."
        />
      </main>

      <Footer />
    </div>
  );
}
