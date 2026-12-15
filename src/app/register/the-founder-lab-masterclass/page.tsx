"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Mic,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { cn } from "@/lib/utils";

const pillars = [
  {
    number: "01",
    title: "Development",
    action: "Build. Ship. Grow.",
    icon: Code2,
    desc: "Learn real-world architecture and rapid prototyping. Move beyond academic toy projects to production-grade software that scales.",
    topics: [
      "Full-stack architecture from zero to production",
      "API design, databases & resilient deployment",
      "Shipping MVPs before running out of momentum",
      "Engineering for real clients and users",
    ],
  },
  {
    number: "02",
    title: "Automation",
    action: "Work Smarter.",
    icon: Cpu,
    desc: "Harness the cutting edge of AI agents, automated workflows, and operational systems to multiply your output by 10x with zero extra headcount.",
    topics: [
      "AI agents & LLM workflow integration",
      "Automating lead capture, CRM & customer touchpoints",
      "Eliminating manual, repetitive agency labor",
      "Building internal software tooling that saves hundreds of hours",
    ],
  },
  {
    number: "03",
    title: "Sales",
    action: "Turn Ideas Into Revenue.",
    icon: TrendingUp,
    desc: "Code is only half the battle. Master client acquisition, value-based pricing, and closing high-ticket international contracts.",
    topics: [
      "Finding real problems people will pay to solve",
      "Client discovery calls & high-converting proposals",
      "Value-based pricing vs commoditized hourly rates",
      "Cold outreach, negotiation, and retainer contracts",
    ],
  },
  {
    number: "04",
    title: "Leadership",
    action: "Lead. Build. Inspire.",
    icon: Sparkles,
    desc: "Transition from solo hacker to effective founder. Build high-performing teams, foster culture, and think long-term.",
    topics: [
      "Founder psychology, discipline & mental toughness",
      "Hiring, delegating and motivating technical talent",
      "Managing project risk, cash flow and client expectations",
      "Building an enduring brand that commands respect",
    ],
  },
];

const universityVsFounder = [
  {
    uni: "Memorizing textbooks & obsolete theoretical paradigms",
    founder: "Building real production products using modern tech stacks",
  },
  {
    uni: "Polishing CVs to compete with thousands of other applicants",
    founder: "Creating companies, owning equity, and generating your own revenue",
  },
  {
    uni: "Waiting for internships and entry-level permission",
    founder: "Shipping MVPs and pitching directly to paying business clients",
  },
  {
    uni: "Working in isolated academic silos with no market feedback",
    founder: "Navigating real-world development, automation, and leadership",
  },
];

const availableLearningInterests = [
  "Full-Stack Architecture & Production Web Apps",
  "AI Agents & Automated Business Workflows",
  "High-Ticket Sales, Client Pitching & Pricing",
  "Startup Strategy & Founder Leadership",
  "Freelancing to Tech Agency Transition",
  "MVP Prototyping & Product Launch",
];

export default function FounderLabPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    university: "",
    major: "",
    stage: "",
    plan: "Group Cohort (PKR 5,000)",
    mode: "On-site (Skardu Campus)",
    interests: [
      "Full-Stack Architecture & Production Web Apps",
      "AI Agents & Automated Business Workflows",
    ],
    motivation: "",
    honeypot: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const toggleInterest = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== interest)
          : [...prev.interests, interest],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg("Please fill in your name, email, and WhatsApp/phone number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "founder-lab",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          university: formData.university,
          major: formData.major,
          stage: formData.stage,
          plan: formData.plan,
          mode: formData.mode,
          interests: formData.interests,
          motivation: formData.motivation,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setIsSubmitted(true);
    } catch {
      setErrorMsg("Could not submit registration. Please try again or reach us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="21-Day Masterclass · Led by Syed Saqlain Abbas"
          title="The Founder Lab:"
          accent="Build the Company. Not Just the Resume."
        >
          <p>
            A 21-day intensive hands-on masterclass in Skardu &amp; online covering full-stack
            production engineering, AI automation, high-ticket sales, and founder leadership.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-4 text-brand" aria-hidden="true" />
              21 Days Intensive
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 text-brand" aria-hidden="true" />
              On-site (Skardu) &amp; Live Online
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mic className="size-4 text-brand" aria-hidden="true" />
              Direct CEO Mentorship
            </span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#register-form" className={btn.light}>
              Reserve Your Seat
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#pillars" className={btn.outline}>
              View 4 Pillars
            </a>
          </div>
        </PageHero>

        {/* Poster + University vs Founder */}
        <section className={cn(container, "py-14 sm:py-20")}>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div className="overflow-hidden rounded-3xl border border-border bg-surface p-3 shadow-card">
              <Image
                src="/images/founder-lab/the-founder-lab-poster.avif"
                alt="The Founder Lab 21-Day Masterclass Poster"
                width={600}
                height={750}
                className="w-full rounded-2xl object-cover"
              />
            </div>

            <div>
              <Eyebrow>The Paradigm Shift</Eyebrow>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl">
                Why The Founder Lab Exists
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Universities teach syntax and theory. The market rewards builders who can ship real
                products, automate operations with AI, and close paying clients.
              </p>

              <div className="mt-8 space-y-4">
                {universityVsFounder.map((row) => (
                  <div key={row.uni} className="grid gap-3 rounded-2xl bg-surface p-5 sm:grid-cols-2">
                    <div className="text-sm text-muted-foreground">
                      <span className="eyebrow block text-[0.65rem]">Traditional Path</span>
                      <p className="mt-1">{row.uni}</p>
                    </div>
                    <div className="text-sm font-medium text-foreground">
                      <span className="eyebrow block text-[0.65rem] text-brand-strong">Founder Lab</span>
                      <p className="mt-1">{row.founder}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4 Pillars */}
        <section id="pillars" className="scroll-mt-24 px-2 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <div className={cn(container, "py-14 sm:py-20")}>
              <p className="eyebrow text-brand">Curriculum</p>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
                4 Pillars of a Tech Founder
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {pillars.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.number}
                      className="rounded-3xl border border-ink-border bg-ink-raised/60 p-7 sm:p-8"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex size-11 items-center justify-center rounded-xl bg-ink text-brand">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-sm text-brand">{p.number}</span>
                      </div>
                      <h3 className="mt-5 text-2xl font-medium">
                        {p.title} - <span className="text-brand">{p.action}</span>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{p.desc}</p>
                      <ul className="mt-5 space-y-2 border-t border-ink-border pt-4 text-sm text-ink-muted">
                        {p.topics.map((t) => (
                          <li key={t} className="flex gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing + Registration Form */}
        <section id="register-form" className="scroll-mt-24 px-2 py-6 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.4fr]")}>
              <div className="space-y-6">
                <Eyebrow>Enrollment Tracks</Eyebrow>
                <h2 className="text-3xl font-medium sm:text-4xl">Choose Your Seat</h2>

                <div className="rounded-3xl bg-card p-7 shadow-card">
                  <p className="eyebrow text-xs text-brand-strong">Group Cohort</p>
                  <p className="mt-2 font-display text-3xl font-medium">PKR 5,000</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Full 21-day live workshops, group architecture reviews, and cohort community.
                  </p>
                </div>

                <div className="rounded-3xl bg-ink p-7 text-ink-foreground shadow-card">
                  <p className="eyebrow text-xs text-brand">1-on-1 Mentorship</p>
                  <p className="mt-2 font-display text-3xl font-medium">PKR 25,000</p>
                  <p className="mt-2 text-sm text-ink-muted">
                    Direct 1-on-1 founder sessions with Syed Saqlain Abbas, custom MVP roadmap, and
                    priority client-pitching coaching.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-card p-7 shadow-card sm:p-10">
                {isSubmitted ? (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="mx-auto size-12 text-brand-strong" aria-hidden="true" />
                    <h3 className="mt-4 text-2xl font-medium">Seat Reserved!</h3>
                    <p className="mt-2 text-muted-foreground">
                      Your registration for The Founder Lab has been received. Our team will reach out on WhatsApp with confirmation details.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-2xl font-medium">Register for The Founder Lab</h3>
                    <input
                      type="text"
                      name="honeypot"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      className="hidden"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        required
                        placeholder="Full Name *"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        required
                        placeholder="WhatsApp / Phone *"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                      />
                      <input
                        placeholder="University / Company"
                        value={formData.university}
                        onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <select
                        value={formData.plan}
                        onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                      >
                        <option value="Group Cohort (PKR 5,000)">Group Cohort (PKR 5,000)</option>
                        <option value="1-on-1 Mentorship (PKR 25,000)">1-on-1 Mentorship (PKR 25,000)</option>
                      </select>
                      <select
                        value={formData.mode}
                        onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                      >
                        <option value="On-site (Skardu Campus)">On-site (Skardu Campus)</option>
                        <option value="Live Online">Live Online</option>
                      </select>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-medium text-muted-foreground">Focus Areas</p>
                      <div className="flex flex-wrap gap-2">
                        {availableLearningInterests.map((interest) => {
                          const selected = formData.interests.includes(interest);
                          return (
                            <button
                              key={interest}
                              type="button"
                              onClick={() => toggleInterest(interest)}
                              className={cn(
                                "cursor-pointer rounded-full px-3 py-1.5 text-xs transition-colors",
                                selected
                                  ? "bg-ink text-ink-foreground"
                                  : "border border-border bg-surface text-muted-foreground",
                              )}
                            >
                              {interest}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="What do you want to build or achieve in these 21 days?"
                      value={formData.motivation}
                      onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                      className="w-full rounded-xl border border-input bg-background p-3.5 text-sm outline-none focus:border-brand"
                    />
                    {errorMsg ? <p className="text-sm text-destructive">{errorMsg}</p> : null}
                    <button type="submit" disabled={isSubmitting} className={cn(btn.dark, "w-full")}>
                      <GraduationCap className="size-4" aria-hidden="true" />
                      {isSubmitting ? "Submitting..." : "Complete Registration"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
