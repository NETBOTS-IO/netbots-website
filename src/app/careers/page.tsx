"use client";

import React, { useState } from "react";
import { CheckCircle2, MapPin, Briefcase, X } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { getStoredUTM } from "@/components/tracking/UTMTracker";
import { cn } from "@/lib/utils";

interface JobRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

const openRoles: JobRole[] = [
  {
    id: "role-1",
    title: "Full Stack Next.js / MERN Developer",
    department: "Engineering",
    location: "Skardu / Hybrid",
    type: "Full-Time",
    description:
      "We are looking for a Full Stack Developer experienced with Next.js, React, Node.js, and MongoDB to architect high-performance enterprise applications.",
    requirements: [
      "Strong proficiency in JavaScript, TypeScript, React, and Next.js (App Router).",
      "Experience building RESTful and GraphQL APIs with Node.js and Express.",
      "Familiarity with MongoDB, PostgreSQL, and basic database design.",
      "Understanding of modern deployment workflows (Vercel, AWS, Docker).",
    ],
  },
  {
    id: "role-2",
    title: "AI Workflows & LLM Integration Engineer",
    department: "AI & Automation",
    location: "Skardu / Remote",
    type: "Full-Time",
    description:
      "Join us to design and deploy state-of-the-art Agentic AI workflows, integrate LLMs, and automate complex enterprise pipelines.",
    requirements: [
      "Experience working with OpenAI API, Anthropic Claude, LangChain, or LlamaIndex.",
      "Proficiency in Python and JavaScript (Node.js).",
      "Understanding of prompt engineering, vector databases (Pinecone, ChromaDB), and RAG systems.",
      "Ability to build secure, robust backend systems.",
    ],
  },
  {
    id: "role-3",
    title: "Technical SEO & Content Strategist",
    department: "Digital Marketing",
    location: "Skardu / Hybrid",
    type: "Full-Time",
    description:
      "Help our clients scale their digital presence by designing and executing technical SEO strategies, content plans, and optimization campaigns.",
    requirements: [
      "Proven experience in Technical SEO, on-page optimization, and keyword analysis.",
      "Deep understanding of Google Analytics (GA4), Search Console, and Microsoft Clarity.",
      "Excellent technical writing skills with a focus on web architecture, SaaS, and AI.",
      "Experience with social media marketing and brand positioning.",
    ],
  },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    portfolio: "",
    experience: "",
    resumeLink: "",
    coverLetter: "",
    honeypot: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    if (formData.honeypot) {
      setStatus("success");
      return;
    }
    setStatus("submitting");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "career",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          portfolio: formData.portfolio,
          experience: formData.experience,
          resumeLink: formData.resumeLink,
          coverLetter: formData.coverLetter,
          roleTitle: selectedRole.title,
          utmData: getStoredUTM(),
        }),
      });
      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          portfolio: "",
          experience: "",
          resumeLink: "",
          coverLetter: "",
          honeypot: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero eyebrow="Careers at NetBots" title="Build Global Systems" accent="From Gilgit-Baltistan">
          Join a high-ownership team of systems architects, AI engineers, and growth strategists
          shipping production software for clients across Pakistan, Europe, and North America.
        </PageHero>

        <section className={cn(container, "py-14 sm:py-20")}>
          <Eyebrow>Open Positions</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">Current Openings</h2>

          <div className="mt-10 space-y-6">
            {openRoles.map((role) => (
              <article
                key={role.id}
                className="flex flex-col justify-between gap-6 rounded-3xl bg-surface p-7 sm:p-9 lg:flex-row lg:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="rounded-full bg-brand-soft px-3 py-1 text-brand-strong">
                      {role.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Briefcase className="size-3.5" aria-hidden="true" />
                      {role.type}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-medium">{role.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted-foreground">{role.description}</p>
                  <ul className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                    {role.requirements.map((req) => (
                      <li key={req} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-strong" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole(role);
                    setStatus("idle");
                  }}
                  className={cn(btn.dark, "shrink-0 self-start lg:self-center")}
                >
                  Apply Now
                </button>
              </article>
            ))}
          </div>
        </section>

        <CtaBand
          title="Don't see your exact role?"
          text="Send us your portfolio or GitHu, e're always looking for exceptional engineers and designers."
        />
      </main>

      {selectedRole ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-card p-7 shadow-card sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-xs text-brand-strong">Application</p>
                <h2 id="apply-modal-title" className="mt-1 text-2xl font-medium">
                  {selectedRole.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                aria-label="Close application modal"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border hover:bg-surface"
              >
                <X className="size-4" />
              </button>
            </div>

            {status === "success" ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-12 text-brand-strong" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-medium">Application Submitted</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thank you for applying for {selectedRole.title}. Our hiring team will review your profile shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleInputChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    name="name"
                    required
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    name="phone"
                    required
                    placeholder="Phone / WhatsApp *"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                  />
                  <input
                    name="experience"
                    placeholder="Years of Experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                  />
                </div>
                <input
                  name="portfolio"
                  placeholder="GitHub / Portfolio / LinkedIn URL"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                  className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                />
                <input
                  name="resumeLink"
                  placeholder="Google Drive / CV Link *"
                  required
                  value={formData.resumeLink}
                  onChange={handleInputChange}
                  className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:border-brand"
                />
                <textarea
                  name="coverLetter"
                  rows={3}
                  placeholder="Tell us about a system or project you're proud of..."
                  value={formData.coverLetter}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-input bg-background p-3.5 text-sm outline-none focus:border-brand"
                />
                {status === "error" ? (
                  <p className="text-sm text-destructive">Failed to submit. Please try again.</p>
                ) : null}
                <button type="submit" disabled={status === "submitting"} className={cn(btn.dark, "w-full")}>
                  {status === "submitting" ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}

      <Footer />
    </div>
  );
}
