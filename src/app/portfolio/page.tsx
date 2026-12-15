import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, PageHero, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { caseStudies } from "@/content/case-studies";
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
        <PageHero eyebrow="Case Studies" title="Real Systems." accent="Real Outcomes.">
          See how NetBots has helped enterprises across finance, hospitality, and healthcare automate
          operations and scale with custom software and AI.
        </PageHero>

        <section className={cn(container, "space-y-8 py-14 sm:py-20")}>
          {caseStudies.map((c) => (
            <article
              key={c.id}
              id={c.id}
              className="grid scroll-mt-28 overflow-hidden rounded-3xl bg-ink text-ink-foreground lg:grid-cols-[1fr_1.2fr]"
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
                <h2 className="mt-4 text-3xl font-medium">{c.client}</h2>
                <dl className="mt-8 space-y-6">
                  {[
                    { label: "The Challenge", text: c.challenge },
                    { label: "What We Built", text: c.built },
                    { label: "The Outcome", text: c.outcome },
                  ].map((row) => (
                    <div key={row.label} className="border-t border-ink-border pt-5">
                      <dt className="eyebrow text-xs text-ink-muted">{row.label}</dt>
                      <dd className="mt-2 leading-relaxed">{row.text}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <li key={t} className="rounded-full border border-ink-border px-3 py-1 text-sm text-ink-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <CtaBand
          title="Ready to be our next success story?"
          text="Book a free technical audit and let's map the path from where you are to where you want to be."
        />
      </main>

      <Footer />
    </div>
  );
}
