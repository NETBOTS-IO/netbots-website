import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DarkPanelWatermark } from "@/components/site/NetworkLogoMark";
import { CtaBand, Eyebrow, PageHero, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { FAQPageSchema } from "@/components/structured-data/FAQPageSchema";
import { LocalBusinessSchema } from "@/components/structured-data/LocalBusinessSchema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  aboutFaqs,
  departmentHeads,
  leaders,
  principles,
  stats,
  teamMembers,
  type TeamMember,
} from "@/content/site";
import { cn } from "@/lib/utils";

export default function AboutPage() {
  const faqSchemaItems = aboutFaqs.map((f) => ({
    question: f.q,
    answer: f.a,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LocalBusinessSchema />
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io" },
          { name: "About", item: "https://netbots.io/about" },
        ]}
      />
      <FAQPageSchema faqs={faqSchemaItems} />
      <Header />

      <main>
        <PageHero
          eyebrow="About NetBots · Est. 2023"
          title="Engineering Resilient Digital Infrastructure for"
          accent="Ambitious Enterprises"
        >
          Net Bots (SMC-Private) Limited is a full-cycle software engineering, applied AI, and
          growth-architecture firm headquartered in Skardu with operations in Rawalpind, elivering
          mission-critical platforms for clients across Pakistan, the UK, Europe, and North America.
        </PageHero>

        {/* Corporate Overview & Key Metrics */}
        <section className="px-2 pt-3 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "py-14 sm:py-20")}>
              <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
                <div>
                  <Eyebrow>Corporate Profile</Eyebrow>
                  <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
                    Built for Reliability. Engineered for ROI.
                  </h2>
                </div>
                <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
                  <p>
                    <strong className="text-foreground">Net Bots (SMC-Private) Limited</strong> bridges the
                    gap between deep systems engineering and measurable commercial outcomes. Rather than
                    shipping fragmented templates or brittle no-code patches, we architect proprietary
                    web platforms, offline-capable enterprise ERPs, and privacy-preserving AI workflows
                    tailored to each client&apos;s operational reality.
                  </p>
                  <p>
                    Our multidisciplinary team, panning systems architects, full-stack engineers, AI
                    specialists, product designers, and performance marketer, perate around one
                    executive standard:{" "}
                    <strong className="text-foreground">
                      technology must compound revenue, eliminate manual overhead, and remain resilient
                      under real-world constraints.
                    </strong>
                  </p>
                </div>
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-10 lg:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="eyebrow text-xs text-muted-foreground">{s.label}</dt>
                    <dd className="mt-2 font-display text-4xl font-medium text-foreground sm:text-5xl">
                      {s.value}
                      <span className="text-brand-strong">{s.suffix}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Executive Leadership */}
        <section className={cn(container, "py-16 sm:py-24")}>
          <Eyebrow>Executive Leadership</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">Leadership</h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {leaders.map((l) => (
              <li
                key={l.name}
                className="flex flex-col overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-card sm:grid sm:grid-cols-[14rem_1fr]"
              >
                <div className="aspect-4/3 w-full shrink-0 overflow-hidden bg-ink-deep sm:aspect-auto sm:h-full">
                  <img
                    src={l.photo}
                    alt={`${l.name} - ${l.role} at NetBots`}
                    loading="lazy"
                    width={640}
                    height={640}
                    className="size-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <h3 className="text-xl sm:text-2xl">{l.name}</h3>
                  <p className="eyebrow mt-1.5 text-xs text-brand sm:mt-2">{l.role}</p>
                  <p className="mt-4 hidden flex-1 text-base leading-relaxed text-ink-muted sm:block">{l.bio}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-border pt-4 text-sm sm:mt-6 sm:pt-5">
                    {l.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className="transition-colors hover:text-brand"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Department & Global Leadership */}
        <section className={cn(container, "pb-16 sm:pb-24")}>
          <Eyebrow>Leadership</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
            Department &amp; Global Leadership
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Department heads and regional directors driving engineering delivery, global market
            expansion, and growth across Pakistan, the United States, and Europe.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {departmentHeads.map((member) => (
              <TeamMemberCard key={`${member.name}-${member.role}`} member={member} />
            ))}
          </ul>
        </section>

        {/* Core Team */}
        <section className={cn(container, "pb-16 sm:pb-24")}>
          <Eyebrow>Multidisciplinary Team</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
            Engineering, Growth &amp; Global Representatives
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            A multidisciplinary team delivering enterprise-grade digital solutions across Pakistan,
            the United States, and Europe.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {teamMembers.map((member) => (
              <TeamMemberCard key={`${member.name}-${member.role}`} member={member} />
            ))}
          </ul>
        </section>

        {/* Operating Principles */}
        <section className="px-2 sm:px-4">
          <div className="ink-glow relative overflow-hidden rounded-3xl text-ink-foreground">
            <DarkPanelWatermark />
            <div className={cn(container, "relative z-10 py-14 sm:py-20")}>
              <p className="eyebrow text-ink-muted">Operating Philosophy</p>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">How We Architect</h2>
              <ul className="mt-10 grid gap-5 lg:grid-cols-3">
                {principles.map((p, i) => (
                  <li key={p.title} className="rounded-2xl border border-ink-border bg-ink-raised/60 p-7">
                    <p className="font-mono text-brand">0{i + 1}</p>
                    <h3 className="mt-4 text-xl">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink-muted">{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Strategic Footprint */}
        <section className={cn(container, "grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr]")}>
          <div>
            <Eyebrow>Strategic Footprint</Eyebrow>
            <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
              From Gilgit-Baltistan to Global Markets
            </h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Operating our engineering headquarters in Skardu, Gilgit-Baltistan alongside our
              Rawalpindi branch office and international representatives in the US and Europe gives
              NetBots a decisive structural advantage: disciplined engineering built for low-latency,
              offline-resilient, and cost-efficient execution.
            </p>
            <p>
              <strong className="text-foreground">
                Systems engineered to stay fast under constrained infrastructure perform effortlessly
                in any global enterprise environment.
              </strong>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-2 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr]")}>
              <div>
                <Eyebrow>FAQ</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium sm:text-4xl">Frequently Asked Questions</h2>
              </div>
              <Accordion type="single" collapsible className="rounded-2xl bg-card px-6 shadow-card">
                {aboutFaqs.map((f) => (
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
          title="Partner With the Architects Behind Your Next Platform"
          text="Schedule a no-obligation technical audit to review your architecture, AI automation roadmap, and growth objectives."
        />
      </main>

      <Footer />
    </div>
  );
}

function TeamMemberCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-transform duration-200 hover:-translate-y-1">
      <div className="aspect-square w-full overflow-hidden bg-ink">
        {member.photo ? (
          <img
            src={member.photo}
            alt={`${member.name} - ${member.role} at NetBots`}
            loading="lazy"
            width={512}
            height={512}
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="ink-glow flex size-full items-center justify-center text-ink-foreground">
            <span className="font-display text-4xl font-medium tracking-wider text-brand">
              {initials}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="eyebrow text-[0.68rem] text-brand-strong">{member.department}</span>
        <h3 className="mt-1.5 text-lg font-medium text-foreground">{member.name}</h3>
        <p className="mt-1 text-sm leading-snug text-muted-foreground">{member.role}</p>
        {member.bio ? (
          <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{member.bio}</p>
        ) : null}
      </div>
    </li>
  );
}
