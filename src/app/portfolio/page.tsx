import Link from "next/link";
import { ArrowUpRight, Bot, CheckCircle2 } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PortfolioClient } from "@/components/portfolio/PortfolioClient";
import { DarkPanelWatermark } from "@/components/site/NetworkLogoMark";
import { TechBadge } from "@/components/site/TechBadge";
import { BtnArrow, CtaBand, Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { aiBotVariants, caseStudies, portfolioProjects } from "@/content/case-studies";
import { clients } from "@/content/media";
import { cn } from "@/lib/utils";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io" },
          { name: "Portfolio & Case Studies", item: "https://netbots.io/portfolio" },
        ]}
      />
      <Header />

      <main>
        <PageHero eyebrow="Portfolio & Case Studies" title="Real Systems." accent="Proven Growth.">
          <p>
            Explore how NetBots partners with healthcare clinics, pharmacies, tour operators, luxury
            hotels, restaurants, startups, and B2B enterprises across custom software, booking
            portals, AI bot variants, and revenue marketing.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Partner Brands", value: `${clients.length}+` },
              { label: "Core Verticals", value: "5 Sectors" },
              { label: "AI Bot Variants", value: "4 Architectures" },
              { label: "Delivery Scope", value: "Software + Growth" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-ink-border bg-ink-raised/70 px-4 py-3"
              >
                <dt className="eyebrow text-[10px] text-ink-muted">{stat.label}</dt>
                <dd className="mt-1 font-display text-lg font-medium text-ink-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </PageHero>

        {/* Flagship Case Studies */}
        <section className={cn(container, "py-14 sm:py-20")}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Flagship Work</Eyebrow>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Featured Enterprise Case Studies
              </h2>
            </div>
            <Link href="/audit" className={cn(btn.dark, "self-start sm:self-auto")}>
              <BtnArrow />
              Discuss Your Project
            </Link>
          </div>

          <div className="mt-10 space-y-8">
            {caseStudies.map((c) => (
              <article
                key={c.id}
                id={c.id}
                className="grid scroll-mt-28 overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-card lg:grid-cols-[1fr_1.25fr]"
              >
                <img
                  src={c.image}
                  alt={c.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={600}
                  className="aspect-2/1 size-full object-cover lg:aspect-auto"
                />
                <div className="p-7 sm:p-10">
                  <p className="eyebrow text-xs text-brand">{c.industry}</p>
                  <h3 className="mt-3 text-2xl font-medium sm:text-3xl">{c.client}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{c.summary}</p>
                  <dl className="mt-7 space-y-5">
                    {[
                      { label: "The Challenge", text: c.challenge },
                      { label: "What We Built", text: c.built },
                      { label: "The Outcome", text: c.outcome },
                    ].map((row) => (
                      <div key={row.label} className="border-t border-ink-border pt-4">
                        <dt className="eyebrow text-xs text-ink-muted">{row.label}</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-ink-foreground/95">
                          {row.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <TechBadge key={t} name={t} variant="dark" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Client Portfolio Across Industries */}
        <section className={cn(container, "pb-14 sm:pb-20")}>
          <div className="mb-8 max-w-3xl">
            <Eyebrow>Client Portfolio Directory</Eyebrow>
            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              Detailed Projects Across Industries &amp; Channels
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              Filter by industry or capability to explore the systems, booking portals, AI bots, and
              revenue marketing campaigns we have delivered.
            </p>
          </div>

          <PortfolioClient projects={portfolioProjects} />
        </section>

        {/* 4 AI Bot Variants Showcase */}
        <section className="px-2 sm:px-4">
          <div className="ink-glow relative overflow-hidden rounded-3xl text-ink-foreground">
            <DarkPanelWatermark />
            <div className={cn(container, "relative z-10 py-14 sm:py-20")}>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="eyebrow text-brand">AI Bots &amp; Agents</p>
                  <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                    Four Production AI Bot Variants Engineered by NetBots
                  </h2>
                  <p className="mt-3 text-ink-muted">
                    From personal executive assistants to automated WhatsApp CRM bots and invoice
                    agents, each variant is tailored to real operational workflows.
                  </p>
                </div>
                <Link href="/services/ai-chatbots" className={cn(btn.light, "self-start lg:self-auto")}>
                  <span>Explore AI Bot Architecture</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <ul className="mt-10 grid gap-6 md:grid-cols-2">
                {aiBotVariants.map((bot) => (
                  <li
                    key={bot.id}
                    className="flex flex-col rounded-2xl border border-ink-border bg-ink-raised/65 p-7"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="eyebrow text-[0.68rem] text-brand">{bot.badge}</span>
                      <Bot className="size-5 text-brand" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-xl font-medium text-ink-foreground">{bot.title}</h3>
                    <p className="mt-1 text-xs font-medium text-brand/90">{bot.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{bot.description}</p>
                    <ul className="mt-5 space-y-2 border-t border-ink-border pt-4 text-sm text-ink-foreground/90">
                      {bot.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-brand"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {bot.stack.map((tech) => (
                        <TechBadge key={tech} name={tech} variant="dark" />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Full Client Roster */}
        <section className={cn(container, "py-14 sm:py-20")}>
          <div className="max-w-2xl">
            <Eyebrow>Trusted Partners</Eyebrow>
            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              Companies &amp; Brands We Have Worked With
            </h2>
            <p className="mt-3 text-muted-foreground">
              {clients.length} verified hospitality, healthcare, tour operator, logistics, and
              technology partners served across software engineering, portals, and growth marketing.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {clients.map((client) => (
              <li
                key={client.key}
                className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-border bg-surface p-4 text-center shadow-xs transition-colors hover:border-brand-strong/40 hover:bg-card"
              >
                <div className="flex h-12 w-full items-center justify-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    width={120}
                    height={48}
                    loading="lazy"
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
                <span className="line-clamp-2 text-xs font-medium text-foreground">
                  {client.name}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <CtaBand
          title="Ready to build your platform or scale your leads?"
          text="Book a free architecture and growth audit with NetBots. We will review your workflow, recommend the right software or AI bot setup, and map a clear timeline."
        />
      </main>

      <Footer />
    </div>
  );
}
