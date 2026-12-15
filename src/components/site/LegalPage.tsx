import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, PageHero, container } from "@/components/site/ui";
import { cn } from "@/lib/utils";

type LegalSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export function LegalPage({
  eyebrow = "Legal",
  title,
  accent,
  lastUpdated,
  intro,
  sections,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero eyebrow={eyebrow} title={title} accent={accent}>
          Last updated: {lastUpdated}
        </PageHero>

        <section className={cn(container, "max-w-4xl py-12 sm:py-16")}>
          <div className="rounded-3xl bg-surface p-7 sm:p-10">
            <p className="text-lg leading-relaxed text-foreground">{intro}</p>

            <div className="mt-8 space-y-8 border-t border-border pt-8">
              {sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="text-xl font-medium text-foreground sm:text-2xl">{sec.heading}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{sec.body}</p>
                  {sec.bullets ? (
                    <ul className="mt-4 space-y-2 text-muted-foreground">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-strong" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>
          </div>
        </section>

        <CtaBand title="Questions about our policies or data security?" />
      </main>

      <Footer />
    </div>
  );
}
