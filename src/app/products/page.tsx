import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { products } from "@/content/site";
import { cn } from "@/lib/utils";

const productHighlights: Record<string, string[]> = {
  "hotel-sync": [
    "100% Offline-First desktop PMS with 0ms LAN sync",
    "Front Desk, Restaurant POS (KOT), Accounting & HR Payroll",
    "OTA Channel Manager (Booking.com, Agoda, Bookme.pk)",
  ],
  accounta: [
    "Automated multi-currency ledger reconciliation",
    "Tax compliance & real-time P&L cash flow forecasting",
    "Built for growing SMEs and enterprise finance teams",
  ],
  "synapse-os": [
    "30+ modules: Clinical EMR, Pharmacy POS, Lab, RIS/PACS & Billing",
    "DRAP Form-6 Narcotics, Allergy Hard-Stop & 19-Role RBAC",
    "Runs on Web, Windows, macOS, Android & iOS (Cloud or Offline)",
  ],
  "gmap-scraper": [
    "High-speed extraction of verified B2B Google Maps leads",
    "Automated contact enrichment, ratings & category filtering",
    "Built for outbound agencies and enterprise sales teams",
  ],
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io" },
          { name: "Products", item: "https://netbots.io/products" },
        ]}
      />
      <Header />

      <main>
        <PageHero eyebrow="Products & Platforms" title="Intelligent Platforms," accent="Ready for Deployment">
          Purpose-built SaaS and desktop platforms for hospitality, healthcare, and enterprise
          financ, ngineered by NetBots for offline resilience, regulatory compliance, and scale.
        </PageHero>

        <section className={cn(container, "py-14 sm:py-20")}>
          <Eyebrow>Product Suite</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
            Enterprise Software Built for Real-World Operations
          </h2>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {products.map((p, i) => {
              const bullets = productHighlights[p.id] ?? [];
              return (
                <li
                  key={p.id}
                  id={p.id}
                  className="group flex scroll-mt-28 flex-col rounded-3xl border border-border bg-surface p-8 transition-all hover:border-brand/40 hover:bg-card hover:shadow-card sm:p-10"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-medium text-brand-strong">0{i + 1}</span>
                    <span className="rounded-full bg-brand-soft px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-brand-strong">
                      {p.link ? "Full Platform" : "Enterprise Tool"}
                    </span>
                  </div>

                  <h3 className="mt-5 text-3xl font-medium text-foreground">{p.name}</h3>
                  <p className="eyebrow mt-2 text-xs text-muted-foreground">{p.tagline}</p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">{p.description}</p>

                  {bullets.length > 0 ? (
                    <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-5 text-sm text-muted-foreground">
                      {bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-strong" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Target:</span> {p.target}
                    </p>
                    {p.link ? (
                      <Link href={p.link.href} className={btn.dark}>
                        {p.link.label}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-strong hover:text-primary"
                      >
                        Request Demo
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <CtaBand
          title="Need a custom solution instead?"
          text="Our platforms are a starting point. We can architect and deploy exactly what your organization needs from the ground up."
        />
      </main>

      <Footer />
    </div>
  );
}
