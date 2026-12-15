import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, PageHero, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { FAQPageSchema } from "@/components/structured-data/FAQPageSchema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/content/site";
import { cn } from "@/lib/utils";

export default function FaqPage() {
  const faqSchemaItems = faqs.map((f) => ({
    question: f.q,
    answer: f.a,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io" },
          { name: "FAQ", item: "https://netbots.io/faq" },
        ]}
      />
      <FAQPageSchema faqs={faqSchemaItems} />
      <Header />

      <main>
        <PageHero eyebrow="FAQ" title="Frequently Asked" accent="Questions">
          Answers to common questions about our web development, AI integration, marketing services,
          pricing, and process.
        </PageHero>

        <section className="px-2 pt-3 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "max-w-4xl py-14 sm:py-20")}>
              <Accordion type="single" collapsible className="rounded-2xl bg-card px-6 shadow-card sm:px-8">
                {faqs.map((f) => (
                  <AccordionItem key={f.q} value={f.q}>
                    <AccordionTrigger className="py-6 text-left font-display text-lg font-normal sm:text-xl">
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
          title="Still have questions?"
          text="Book a free architecture audit and get personalized answers from our team."
        />
      </main>

      <Footer />
    </div>
  );
}
