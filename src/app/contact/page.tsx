"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle } from "lucide-react";
import { z } from "zod";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero, btn, container } from "@/components/site/ui";
import { getStoredUTM } from "@/components/tracking/UTMTracker";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  company: z.string().trim().max(150).optional().default(""),
  objective: z.string().trim().min(1, "Please select your primary objective."),
  challenge: z.string().trim().max(2000).optional().default(""),
  honeypot: z.string().optional().default(""),
});

const objectives = [
  { value: "web-architecture", label: "Enterprise Web Architecture" },
  { value: "ai-integration", label: "Applied AI & Autonomous Agents" },
  { value: "digital-marketing", label: "Strategic Digital Marketing & SEO" },
  { value: "secure-devops", label: "Secure Infrastructure & DevOps" },
  { value: "product-demo", label: "Product Demo (Hotel Sync / Accounta / Synapse OS)" },
  { value: "other", label: "Other / Custom Architecture" },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const field = (name: string) => String(fd.get(name) ?? "");

    const parsed = contactSchema.safeParse({
      name: field("name"),
      email: field("email"),
      company: field("company"),
      objective: field("objective"),
      challenge: field("challenge"),
      honeypot: field("honeypot"),
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }

    if (parsed.data.honeypot) {
      setSent(true);
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          ...parsed.data,
          utmData: getStoredUTM(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSent(true);
    } catch {
      setFormError("We couldn't send your request. Please try again, or reach us on WhatsApp or email.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero eyebrow="Contact" title="Let's Architect Your" accent="Next Phase of Growth">
          Whether you need a full digital transformation, an AI workflow integration, or a
          high-converting marketing strategy, our architects are ready.
        </PageHero>

        <section className="px-2 pt-3 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr]")}>
              <div className="rounded-2xl bg-card p-7 shadow-card sm:p-10">
                {sent ? (
                  <div role="status" className="py-12 text-center">
                    <CheckCircle2 className="mx-auto size-12 text-brand-strong" aria-hidden="true" />
                    <h2 className="mt-5 text-2xl font-medium">Request received</h2>
                    <p className="mt-3 text-muted-foreground">
                      Thank you. Your free architecture audit request has reached our team. We will get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate className="space-y-6">
                    <h2 className="text-2xl font-medium sm:text-3xl">Book Your Free Architecture Audit</h2>
                    <input
                      type="text"
                      name="honeypot"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-medium">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          required
                          maxLength={100}
                          placeholder="Your name"
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium">
                          Work Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          maxLength={255}
                          placeholder="you@company.com"
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="company" className="block text-sm font-medium">
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        name="company"
                        maxLength={150}
                        placeholder="Your company name"
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="objective" className="block text-sm font-medium">
                        Primary Objective *
                      </label>
                      <select
                        id="objective"
                        name="objective"
                        required
                        defaultValue=""
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                      >
                        <option value="" disabled>
                          Select your primary objective
                        </option>
                        {objectives.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="challenge" className="block text-sm font-medium">
                        Describe your challenge
                      </label>
                      <textarea
                        id="challenge"
                        name="challenge"
                        rows={5}
                        maxLength={2000}
                        placeholder="Tell us about your current technical or business challenge..."
                        className="w-full rounded-xl border border-input bg-background p-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                      />
                    </div>

                    {formError ? (
                      <p role="alert" className="text-sm font-medium text-destructive">
                        {formError}
                      </p>
                    ) : null}

                    <button type="submit" disabled={isSubmitting} className={cn(btn.dark, "w-full sm:w-auto")}>
                      {isSubmitting ? "Sending..." : "Request Strategy Call"}
                    </button>
                  </form>
                )}
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl bg-ink p-7 text-ink-foreground">
                  <h2 className="text-xl">Direct Channels</h2>
                  <ul className="mt-6 space-y-6">
                    <li className="flex gap-3.5">
                      <Mail className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                      <div>
                        <p className="eyebrow text-xs text-ink-muted">Email</p>
                        <a href={`mailto:${company.email}`} className="mt-1 block hover:text-brand">
                          {company.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3.5">
                      <MessageCircle className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                      <div>
                        <p className="eyebrow text-xs text-ink-muted">WhatsApp</p>
                        <a
                          href={company.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block hover:text-brand"
                        >
                          {company.whatsapp}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3.5">
                      <MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                      <div>
                        <p className="eyebrow text-xs text-ink-muted">Skardu HQ</p>
                        <a
                          href={company.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block leading-relaxed text-ink-muted hover:text-brand"
                        >
                          {company.legalName}
                          <br />
                          {company.address}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3.5">
                      <MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" />
                      <div>
                        <p className="eyebrow text-xs text-ink-muted">Rawalpindi Branch</p>
                        <p className="mt-1 leading-relaxed text-ink-muted">
                          {company.branchAddress}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-card p-7 shadow-card">
                  <p className="eyebrow text-xs text-brand-strong">What happens next</p>
                  <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                    <li>1. Our lead architect reviews your current stack and goals within 24 hours.</li>
                    <li>2. We schedule a 30-minute discovery call to pinpoint bottlenecks.</li>
                    <li>3. You receive a clear, scoped roadmap with timeline and ROI projections.</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
