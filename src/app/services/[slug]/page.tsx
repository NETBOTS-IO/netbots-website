import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DarkPanelWatermark } from "@/components/site/NetworkLogoMark";
import { TechBadge } from "@/components/site/TechBadge";
import { BtnArrow, CtaBand, Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { FAQPageSchema } from "@/components/structured-data/FAQPageSchema";
import { ProfessionalServiceSchema } from "@/components/structured-data/ProfessionalServiceSchema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { serviceBySlug, servicesData } from "@/content/servicesData";
import { cn } from "@/lib/utils";

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = serviceBySlug[slug];

  if (!data) {
    return {
      title: "Service Not Found | NetBots",
      robots: { index: false },
    };
  }

  const canonicalUrl = `https://netbots.io/services/${slug}`;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: canonicalUrl,
      siteName: "NetBots",
      type: "website",
      images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
      images: ["https://netbots.io/twitter-image.jpg"],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = serviceBySlug[slug];

  if (!data) notFound();

  const otherServices = servicesData.filter((s) => s.slug !== slug);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ProfessionalServiceSchema
        name={data.title}
        description={data.heroSubtitle}
        url={`https://netbots.io/services/${slug}`}
      />
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io/" },
          { name: "Services", item: "https://netbots.io/services" },
          { name: data.title, item: `https://netbots.io/services/${slug}` },
        ]}
      />
      <FAQPageSchema
        faqs={data.faqs.map((f) => ({
          question: f.q,
          answer: f.a,
        }))}
      />
      <Header />

      <main>
        <PageHero eyebrow={`Service ${data.number} · ${data.badge}`} title={data.title}>
          <p>{data.heroSubtitle}</p>

          <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {data.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-ink-border bg-ink-raised/70 px-4 py-3.5"
              >
                <dt className="eyebrow text-[11px] text-ink-muted">{h.label}</dt>
                <dd className="mt-1 font-display text-lg font-medium text-ink-foreground">
                  {h.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/audit" className={btn.light}>
              <BtnArrow />
              Book a Strategy &amp; Architecture Call
            </Link>
            <a href="#execution-process" className={btn.outline}>
              See How We Deliver
            </a>
          </div>
        </PageHero>

        {/* Scope & Capabilities */}
        <section className={cn(container, "py-14 sm:py-20")}>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All Services Overview
          </Link>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Eyebrow>Scope of Work</Eyebrow>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">{data.capabilitiesTitle}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                {data.capabilitiesSubtitle}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface px-5 py-4 lg:max-w-sm">
              <p className="eyebrow text-[11px] text-brand-strong">Ideal Fit</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">{data.idealFor}</p>
            </div>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {data.capabilities.map((cap, idx) => (
              <li
                key={cap.title}
                className="card-hover rounded-3xl border border-border bg-surface p-7 sm:p-8"
              >
                <span className="font-mono text-sm font-medium text-brand-strong">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-xl font-medium text-foreground">{cap.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{cap.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Step-by-Step Professional Execution Process */}
        <section id="execution-process" className={cn(container, "pb-14 sm:pb-20")}>
          <div className="rounded-3xl bg-surface p-7 sm:p-10 lg:p-12">
            <div className="max-w-3xl">
              <Eyebrow>Execution Blueprint</Eyebrow>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">{data.processTitle}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                {data.processSubtitle}
              </p>
            </div>

            <ol className="mt-10 space-y-5">
              {data.process.map((phase) => (
                <li
                  key={phase.step}
                  className="grid gap-6 rounded-2xl border border-border bg-card p-6 shadow-card lg:grid-cols-[12rem_1fr_18rem] lg:items-start lg:p-7"
                >
                  <div className="flex items-center gap-3 lg:block">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-soft font-mono text-base font-semibold text-brand-strong">
                      {phase.step}
                    </span>
                    <p className="eyebrow text-xs text-muted-foreground lg:mt-3">
                      {phase.phaseLabel}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-medium text-foreground">{phase.title}</h3>
                    <p className="mt-2.5 leading-relaxed text-muted-foreground">
                      {phase.description}
                    </p>
                  </div>

                  <div className="rounded-xl bg-surface p-4">
                    <p className="eyebrow text-[11px] text-brand-strong">Key Deliverables</p>
                    <ul className="mt-2.5 space-y-2 text-sm text-foreground">
                      {phase.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-brand-strong"
                            aria-hidden="true"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Business Impact & Technology Stack */}
        <section className="px-2 sm:px-4">
          <div className="ink-glow relative overflow-hidden rounded-3xl text-ink-foreground">
            <DarkPanelWatermark />
            <div className={cn(container, "relative z-10 grid gap-10 py-14 sm:py-20 lg:grid-cols-2")}>
              <div>
                <p className="eyebrow text-brand">Business Impact</p>
                <h2 className="mt-3 text-3xl font-medium sm:text-4xl">{data.impactTitle}</h2>
                <ul className="mt-7 space-y-4">
                  {data.impactPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-ink-muted">
                      <CheckCircle2
                        className="mt-1 size-5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-ink-border bg-ink-raised/65 p-7">
                <p className="eyebrow text-xs text-brand">Technology &amp; Tooling</p>
                <h3 className="mt-2 text-2xl font-medium">
                  Stack &amp; Platforms Used for {data.shortTitle}
                </h3>
                {data.stackNote ? (
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{data.stackNote}</p>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {data.tools.map((tech) => (
                    <TechBadge key={tech} name={tech} variant="dark" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service-Specific FAQs */}
        <section className={cn(container, "max-w-4xl py-14 sm:py-20")}>
          <Eyebrow>Questions &amp; Answers</Eyebrow>
          <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
            Frequently Asked Questions About {data.shortTitle}
          </h2>
          <Accordion type="single" collapsible className="mt-8 rounded-2xl bg-surface px-6">
            {data.faqs.map((f) => (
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
        </section>

        {/* Related Services */}
        <section className={cn(container, "pb-14 sm:pb-20")}>
          <Eyebrow>Explore More</Eyebrow>
          <h2 className="mt-3 text-2xl font-medium sm:text-3xl">Other NetBots Services</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card-hover group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5"
                >
                  <div>
                    <span className="font-mono text-xs text-brand-strong">{s.number}</span>
                    <h3 className="mt-2 text-base font-medium text-foreground group-hover:text-brand-strong">
                      {s.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand-strong">
                    Explore <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <CtaBand
          title={`Ready to launch ${data.shortTitle}?`}
          text="Book a free architecture and strategy audit. We'll map your goals, recommend the right stack or campaign plan, and outline a clear timeline."
        />
      </main>

      <Footer />
    </div>
  );
}
