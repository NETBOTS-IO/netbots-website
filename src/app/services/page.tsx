import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, PageHero, container } from "@/components/site/ui";
import { TechBadge } from "@/components/site/TechBadge";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { services, techStack } from "@/content/site";
import { cn } from "@/lib/utils";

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
        <PageHero eyebrow="Services" title="Comprehensive Software, AI &" accent="Marketing Services" />

        <section className={cn(container, "py-14 sm:py-20")}>
          <ul className="space-y-6">
            {services.map((s) => (
              <li key={s.id} id={s.id} className="scroll-mt-28 rounded-3xl bg-surface p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
                      <s.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-brand-strong">{s.number}</span>
                    <h2 className="text-2xl font-medium sm:text-3xl">{s.title}</h2>
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-strong hover:text-primary"
                  >
                    Service details <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
                <dl className="mt-8 grid gap-5 md:grid-cols-3">
                  {[
                    { label: "Technology", text: s.technology },
                    { label: "Approach", text: s.approach },
                    { label: "Business Impact", text: s.impact },
                  ].map((col) => (
                    <div key={col.label} className="card-hover rounded-2xl bg-card p-6 shadow-card">
                      <dt className="eyebrow text-xs text-muted-foreground">{col.label}</dt>
                      <dd className="mt-3 leading-relaxed">{col.text}</dd>
                    </div>
                  ))}
                </dl>
                {s.tools?.length ? (
                  <div className="mt-6 border-t border-border/70 pt-6">
                    <p className="eyebrow text-xs text-muted-foreground">
                      Tools, Stack &amp; Advanced Frameworks
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {s.tools.map((tool) => (
                        <TechBadge key={tool} name={tool} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="px-2 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <div className={cn(container, "py-14 sm:py-20")}>
              <p className="eyebrow text-ink-muted">Expertise</p>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">Technologies We Excel In</h2>
              <p className="mt-4 max-w-2xl text-lg text-ink-muted">
                We stay at the forefront of technology, mastering the latest tools and frameworks to
                deliver exceptional solutions.
              </p>
              <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {techStack.map((group) => (
                  <li key={group.category} className="card-hover rounded-2xl border border-ink-border bg-ink-raised/60 p-7">
                    <h3 className="text-xl text-brand">{group.category}</h3>
                    <ul className="mt-5 space-y-4">
                      {group.items.map((item) => (
                        <li key={item.name} className="space-y-1.5">
                          <TechBadge name={item.name} variant="dark" />
                          <p className="text-sm text-ink-muted">{item.note}</p>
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
