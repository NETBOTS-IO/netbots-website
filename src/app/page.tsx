import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://netbots.io",
  },
};

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ClientLogosSlider } from "@/components/site/ClientLogosSlider";
import { HeroLogoAnimation } from "@/components/site/HeroLogoAnimation";
import { DarkPanelWatermark } from "@/components/site/NetworkLogoMark";
import { TechBadge } from "@/components/site/TechBadge";
import { TestimonialsSlider } from "@/components/site/TestimonialsSlider";
import { BtnArrow, CtaBand, Eyebrow, btn, container } from "@/components/site/ui";
import { Reveal } from "@/components/ui/Reveal";
import { FAQPageSchema } from "@/components/structured-data/FAQPageSchema";
import { LocalBusinessSchema } from "@/components/structured-data/LocalBusinessSchema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { caseStudies } from "@/content/case-studies";
import { clients, media } from "@/content/media";
import { faqs, principles, services, specialties, stats, testimonials } from "@/content/site";
import { getPosts } from "@/lib/sanity/client";
import { cn } from "@/lib/utils";

export const revalidate = 300;

const legacy = ["Disconnected software", "Manual data entry", "A weak digital footprint"];
const modern = ["Modern frameworks", "Containerized deployments", "Agentic AI workflows"];

export default async function HomePage() {
  const allPosts = await getPosts().catch(() => []);
  const [featured, ...otherPosts] = allPosts;
  const sidePosts = otherPosts.slice(0, 5);
  const getSlug = (s: string | { current: string } | undefined) => (typeof s === "string" ? s : s?.current ?? "");

  const faqSchemaItems = faqs.slice(0, 4).map((f) => ({
    question: f.q,
    answer: f.a,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LocalBusinessSchema />
      <FAQPageSchema faqs={faqSchemaItems} />
      <Header />

      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[44rem] flex-col text-ink-foreground lg:min-h-[50rem]">
          <Image
            src={media.hero}
            alt="NetBots software engineering and AI architecture studio"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/60 to-ink/90" />

          <div className={cn(container, "flex flex-1 items-center pt-28 pb-12 lg:pt-32 lg:pb-16")}>
            <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              <Reveal y={18} className="text-center lg:text-left">
                <p className="eyebrow">Enterprise Software · AI Systems · Global Delivery</p>
                <h1 className="mt-5 max-w-3xl text-4xl leading-[1.1] font-medium sm:text-5xl lg:text-[3.35rem]">
                  We Engineer Software &amp; AI Systems That{" "}
                  <span className="text-brand">Multiply Enterprise Revenue.</span>
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-foreground/85 lg:mx-0">
                  Trusted by 50+ leadership teams across Pakistan, the UK, Europe, and North America.
                  We replace manual bottlenecks with sub-second web platforms, private AI agents, and
                  predictable growth pipelines, delivered in 4–12 weeks.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <Link href="/audit" className={btn.light}>
                    <BtnArrow />
                    Book Your Free Architecture Audit
                  </Link>
                  <a href="#approach" className={btn.outline}>
                    Explore Our Architecture
                    <ArrowDown className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>

              <Reveal y={20} className="mx-auto w-full max-w-md lg:max-w-none">
                <HeroLogoAnimation />
              </Reveal>
            </div>
          </div>

          <div className={cn(container, "pb-9")}>
            <p className="eyebrow text-ink-foreground/80">
              Engineering digital infrastructure from Gilgit-Baltistan to global markets.
            </p>
          </div>
        </section>

        {/* The real cost */}
        <section className="px-2 pt-3 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <Reveal className={cn(container, "grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center")}>
              <div>
                <Eyebrow>The shift</Eyebrow>
                <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl lg:text-5xl">
                  The Real Cost of Outdated Systems
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Disconnected software, manual data entry, and a weak digital footprint aren&apos;t just
                  inconveniences; they&apos;re a recurring tax on your revenue. Off-the-shelf tools force
                  your business to bend around their limits instead of the other way around.
                </p>
              </div>

              <div className="grid overflow-hidden rounded-2xl bg-card shadow-card sm:grid-cols-2">
                <div className="border-t-4 border-border p-7">
                  <p className="eyebrow text-muted-foreground">Off-the-shelf tools</p>
                  <h3 className="mt-4 text-2xl text-muted-foreground">A recurring tax</h3>
                  <ul className="mt-6 space-y-4 text-muted-foreground">
                    {legacy.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted">
                          <Minus className="size-3" aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t-4 border-brand bg-ink p-7 text-ink-foreground">
                  <p className="eyebrow text-brand">The NetBots approach</p>
                  <h3 className="mt-4 text-2xl">Technology that adapts to you</h3>
                  <ul className="mt-6 space-y-4 text-ink-muted">
                    {modern.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section className="px-2 pt-3 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "py-14 sm:py-20")}>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <Eyebrow>Our services</Eyebrow>
                  <h2 className="mt-4 max-w-3xl text-3xl leading-tight font-medium sm:text-4xl lg:text-5xl">
                    Comprehensive Software, AI &amp; Marketing Services
                  </h2>
                </div>
                <Link href="/services" className={cn(btn.light, "self-start sm:self-auto")}>
                  <BtnArrow />
                  View all services
                </Link>
              </div>

              <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="card-hover group flex h-full flex-col rounded-2xl bg-card p-7 shadow-card"
                    >
                      <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
                        <s.icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
                      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{s.summary}</p>
                      <span className="mt-6 flex items-center justify-between text-brand-strong">
                        Learn more
                        <span className="flex size-9 items-center justify-center rounded-full bg-brand-soft transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="ink-glow relative mt-3 overflow-hidden text-ink-foreground">
          <DarkPanelWatermark />
          <Reveal className={cn(container, "relative z-10 py-16 sm:py-24")}>
            <h2 className="max-w-3xl text-4xl leading-[1.15] font-medium sm:text-5xl">
              We&apos;re committed to lead your{" "}
              <span className="text-brand">digital journey to success</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
              Our custom software solutions transform traditional operations into measurable,
              self-improving growth engines for businesses across Pakistan and globally.
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={cn("flex flex-col-reverse", i > 0 && "lg:border-l lg:border-ink-border lg:pl-8")}
                >
                  <dt className="eyebrow mt-4 text-ink-muted">{s.label}</dt>
                  <dd className="font-display text-5xl sm:text-6xl">
                    {s.value}
                    <span className="text-brand">{s.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Clients - Uniform normalized slider */}
        <section className={cn(container, "py-16 sm:py-24")}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Selected clients</Eyebrow>
              <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl">
                Trusted by Operations &amp; Infrastructure Leaders
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              26+ organizations across hospitality, healthcare, logistics, and enterprise tech rely on NetBots systems.
            </p>
          </div>

          <ClientLogosSlider clients={clients} />
        </section>

        {/* Case studies */}
        <section className={cn(container, "pb-16 sm:pb-24")}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Case studies</Eyebrow>
              <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl lg:text-5xl">
                Results, Not Promises
              </h2>
            </div>
            <Link href="/portfolio" className={cn(btn.dark, "self-start sm:self-auto")}>
              <BtnArrow />
              View all case studies
            </Link>
          </div>

          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/portfolio#${c.id}`}
                  className="card-hover group flex h-full flex-col overflow-hidden rounded-3xl bg-ink text-ink-foreground"
                >
                  <div className="relative aspect-2/1 overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="eyebrow absolute top-4 left-4 rounded-full bg-ink/75 px-3 py-1.5 text-xs backdrop-blur-sm">
                      {c.industry}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl leading-snug">{c.title}</h3>
                    <p className="eyebrow mt-5 text-xs text-ink-muted">{c.tags.slice(0, 3).join(" · ")}</p>
                    <span className="mt-auto flex items-center justify-between border-t border-ink-border pt-6 font-mono text-sm">
                      <span>Read the case study</span>
                      <span className="flex size-11 items-center justify-center rounded-full bg-brand text-brand-foreground">
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Testimonials Slider */}
        <section className="px-2 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <Reveal className={cn(container, "py-14 sm:py-20")}>
              <p className="eyebrow text-ink-muted">Testimonials</p>
              <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl lg:text-5xl">
                What Our Clients Say
              </h2>
              <p className="mt-4 max-w-xl text-lg text-ink-muted">
                Read how we have helped regional and international teams automate, scale, and capture markets.
              </p>
              <TestimonialsSlider testimonials={testimonials} />
            </Reveal>
          </div>
        </section>

        {/* Approach */}
        <section id="approach" className="scroll-mt-24 px-2 pt-3 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <div className={cn(container, "py-14 sm:py-20")}>
              <p className="eyebrow text-ink-muted">The NetBots approach</p>
              <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <h2 className="text-3xl leading-tight font-medium sm:text-4xl lg:text-5xl">
                    Technology That Adapts to You,{" "}
                    <span className="text-brand">Not the Other Way Around</span>
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                    Using modern frameworks, containerized deployments, and agentic AI workflows, we
                    architect bespoke systems that absorb the operational load, so you get your time
                    back and your business gets its momentum back.
                  </p>
                </div>
                <Link href="/about" className={cn(btn.light, "self-start lg:self-auto")}>
                  <BtnArrow />
                  How we think
                </Link>
              </div>

              <ul className="mt-12 grid gap-5 lg:grid-cols-3">
                {principles.map((p, i) => (
                  <li key={p.title} className="card-hover rounded-2xl border border-ink-border bg-ink-raised/60 p-7">
                    <p className="font-mono text-brand">0{i + 1}</p>
                    <h3 className="mt-4 text-xl">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink-muted">{p.text}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-12 border-t border-ink-border pt-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="eyebrow text-ink-muted">Industries &amp; technologies we specialize in</p>
                  <Link href="/services" className="text-sm font-medium text-brand hover:underline">
                    Explore full tech stack →
                  </Link>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {specialties.map((s) => (
                    <li key={s}>
                      <TechBadge name={s} variant="dark" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Blog (Live from Sanity) */}
        <section className={cn(container, "py-16 sm:py-24")}>
          <div className="flex items-end justify-between gap-6 border-b-2 border-foreground pb-6">
            <div>
              <Eyebrow>Engineering insights</Eyebrow>
              <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl lg:text-5xl">
                Conversations that go beyond the code
              </h2>
            </div>
            <Link href="/blog" className="hidden shrink-0 items-center gap-2 font-medium text-primary hover:text-brand-strong sm:inline-flex">
              All blogs <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            {featured ? (
              <Link href={`/blog/${getSlug(featured.slug)}`} className="group block">
                <div className="rounded-2xl bg-ink p-8 text-ink-foreground">
                  <div className="flex justify-between border-b border-ink-border pb-4 font-mono text-xs tracking-widest text-ink-muted uppercase">
                    <span>{featured.category}</span>
                    <span>No. 01</span>
                  </div>
                  <p className="mt-8 font-display text-3xl leading-tight font-medium sm:text-4xl">
                    {featured.title}
                  </p>
                  <div className="mt-6 h-px w-28 bg-brand" />
                  <p className="mt-8 border-t border-ink-border pt-5 font-mono text-xs tracking-widest text-ink-muted uppercase">
                    {featured.tags?.slice(0, 3).join(" · ") || "Engineering · Architecture · AI"}
                  </p>
                </div>
                <p className="mt-6 font-mono text-sm text-muted-foreground">
                  <span className="tracking-widest text-brand-strong uppercase">Featured insight</span>
                  {"  ·  "}
                  {featured.publishedAt ? new Date(featured.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                  {featured.estimatedReadTime ? ` · ${featured.estimatedReadTime}` : ""}
                </p>
                <h3 className="mt-3 text-2xl leading-snug group-hover:text-brand-strong sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{featured.excerpt}</p>
                {featured.author?.name ? (
                  <p className="mt-4 text-muted-foreground">
                    Written by <span className="font-semibold text-foreground">{featured.author.name}</span> · NetBots
                  </p>
                ) : null}
              </Link>
            ) : null}

            <ol className="divide-y divide-border lg:pt-2">
              {sidePosts.map((post, i) => {
                const slug = getSlug(post.slug);
                return (
                <li key={post._id || slug}>
                  <Link href={`/blog/${slug}`} className="group flex gap-5 py-6">
                    <span className="pt-1 font-mono text-sm text-muted-foreground">0{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block font-display text-xl leading-snug group-hover:text-brand-strong">
                        {post.title}
                      </span>
                      <span className="mt-2 block font-mono text-sm text-muted-foreground">
                        {post.category}
                        {post.estimatedReadTime ? ` · ${post.estimatedReadTime}` : ""}
                      </span>
                    </span>
                  </Link>
                </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-2 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr]")}>
              <div>
                <Eyebrow>FAQ</Eyebrow>
                <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl lg:text-5xl">
                  Frequently Asked Questions
                </h2>
                <Link href="/faq" className="mt-7 inline-flex items-center gap-2 font-medium text-primary hover:text-brand-strong">
                  See all FAQs <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <Accordion type="single" collapsible className="rounded-2xl bg-card px-6 shadow-card">
                {faqs.slice(0, 4).map((f) => (
                  <AccordionItem key={f.q} value={f.q}>
                    <AccordionTrigger className="py-5 text-left font-display text-lg font-normal">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <CtaBand
          title="Ready to Architect Your Next Phase of Growth?"
          text="Book a free, no-obligation technical audit. We'll map your current stack, flag the leaks, and show you exactly where automation and better architecture will pay for itself."
        />
      </main>

      <Footer />
    </div>
  );
}
