import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DarkPanelWatermark } from "@/components/site/NetworkLogoMark";
import { TechBadge, TechLogoTile } from "@/components/site/TechBadge";
import { CtaBand, Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { services, techStack } from "@/content/site";
import { cn } from "@/lib/utils";

const engagementModels = [
  {
    tag: "01 · Fixed Scope",
    title: "Turnkey Project Delivery",
    desc: "Ideal for custom software, websites, mobile apps, or chatbots with clear deliverables, weekly demos, and a predictable 4 to 12 week launch timeline.",
  },
  {
    tag: "02 · Dedicated Pod",
    title: "Embedded Engineering Team",
    desc: "Scale your roadmap with full-stack engineers, AI specialists, and UI/UX designers integrated directly into your Slack, Jira, or Linear workflow.",
  },
  {
    tag: "03 · Growth & Retainer",
    title: "Revenue, AI & SRE Retainer",
    desc: "Ongoing SEO/AEO, Google and Meta paid acquisition, AI agent tuning, and 24/7 DevOps monitoring tied directly to business KPIs.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io" },
          { name: "Services", item: "https://netbots.io/services" },
        ]}
      />
      <Header />

      <main>
        <PageHero
          eyebrow="Services Overview"
          title="Software, AI, Apps &"
          accent="Revenue Growth"
        >
          <p>
            Explore our eight core service lines below. Every capability includes a concise overview
            on this page and a complete step-by-step execution blueprint on its dedicated service
            page.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-raised/70 px-3.5 py-1.5 text-xs font-medium text-ink-foreground transition-colors hover:border-brand/60 hover:text-brand"
                >
                  <span className="font-mono text-brand">{s.number}</span>
                  <span>{s.shortTitle}</span>
                </a>
              </li>
            ))}
          </ul>
        </PageHero>

        {/* Core Services Overview */}
        <section className={cn(container, "py-14 sm:py-20")}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Core Capabilities</Eyebrow>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Eight Specialized Services. One Accountable Team.
              </h2>
            </div>
            <Link href="/audit" className={cn(btn.dark, "self-start sm:self-auto")}>
              Book Free Consultation
            </Link>
          </div>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <li
                key={s.id}
                id={s.id}
                className="card-hover scroll-mt-28 flex flex-col rounded-3xl border border-border bg-surface p-7 shadow-card sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] font-medium text-brand-strong">
                    {s.number} · {s.badge}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-medium text-foreground">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.summary}</p>

                <p className="mt-4 rounded-xl border border-border/80 bg-card px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Best for: </span>
                  {s.idealFor}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-border/80 pt-5 text-sm text-foreground">
                  {s.overviewBullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-brand-strong"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {s.tools.slice(0, 5).map((tool) => (
                    <TechBadge key={tool} name={tool} />
                  ))}
                </div>

                <Link
                  href={`/services/${s.slug}`}
                  className={cn(btn.dark, "mt-7 w-full justify-between text-sm")}
                >
                  <span>Explore Process, Deliverables &amp; FAQs</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* How Every Engagement Runs + Engagement Models */}
        <section className={cn(container, "pb-14 sm:pb-20")}>
          <div className="rounded-3xl border border-border bg-surface p-7 sm:p-10">
            <Eyebrow>Execution Standard</Eyebrow>
            <h2 className="mt-3 text-2xl font-medium sm:text-3xl">
              How Every NetBots Engagement Runs
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Open any service above to view its full step-by-step playbook. Across every project, we
              follow four strict delivery standards:
            </p>
            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Audit & Scope",
                  desc: "Map real business bottlenecks, unit economics, and system requirements before writing a single line of code or spending ad budget.",
                },
                {
                  step: "02",
                  title: "Stack Selection",
                  desc: "Choose the right technology for your needs instead of a forced template, whether web, desktop, mobile, AI agents, or legacy bridges.",
                },
                {
                  step: "03",
                  title: "Sprint Delivery",
                  desc: "Weekly live staging builds, automated QA checks, and transparent progress metrics you can inspect directly.",
                },
                {
                  step: "04",
                  title: "Launch & Scale",
                  desc: "Full IP handover, staff onboarding, live telemetry, and continuous optimization tied to measurable revenue or time saved.",
                },
              ].map((item) => (
                <li key={item.step} className="rounded-2xl bg-card p-6 shadow-card">
                  <span className="font-mono text-sm font-medium text-brand-strong">{item.step}</span>
                  <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-border pt-8">
              <Eyebrow>Collaboration Models</Eyebrow>
              <div className="mt-5 grid gap-5 lg:grid-cols-3">
                {engagementModels.map((model) => (
                  <div key={model.title} className="rounded-2xl bg-card p-6 shadow-card">
                    <span className="font-mono text-xs font-medium text-brand-strong">
                      {model.tag}
                    </span>
                    <h3 className="mt-2 text-lg font-medium text-foreground">{model.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {model.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technologies We Excel In */}
        <section className="px-2 sm:px-4">
          <div className="ink-glow relative overflow-hidden rounded-3xl text-ink-foreground">
            <DarkPanelWatermark />
            <div className={cn(container, "relative z-10 py-14 sm:py-20")}>
              <p className="eyebrow text-ink-muted">Engineering Stack</p>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
                Technologies We Excel In
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-ink-muted">
                We are technology-agnostic, selecting the optimal, battle-tested frameworks,
                local-first AI runtimes, and cloud infrastructure for each client&apos;s exact
                requirements.
              </p>
              <ul className="mt-10 grid gap-6 lg:grid-cols-2">
                {techStack.map((group) => (
                  <li
                    key={group.category}
                    className="rounded-2xl border border-ink-border bg-ink-raised/60 p-6 sm:p-7"
                  >
                    <h3 className="text-xl font-medium text-brand">{group.category}</h3>
                    {group.summary ? (
                      <p className="mt-1.5 text-sm text-ink-muted">{group.summary}</p>
                    ) : null}
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <TechLogoTile name={item.name} note={item.note} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CtaBand title="Not sure which service fits your challenge?" />
      </main>

      <Footer />
    </div>
  );
}
