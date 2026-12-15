"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code,
  LineChart,
  Palette,
  Terminal,
  Users,
} from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { getStoredUTM } from "@/components/tracking/UTMTracker";
import { cn } from "@/lib/utils";

const courses = [
  {
    title: "Artificial Intelligence",
    duration: "8 weeks",
    level: "Beginner",
    icon: Bot,
    desc: "Learn practical AI engineering, LLM workflows, and hands-on agentic system implementation.",
    topics: [
      "Introduction to AI & ML",
      "Python Programming",
      "Data Processing",
      "Neural Networks",
      "Model Training",
      "Project Implementation",
    ],
  },
  {
    title: "Advanced Cloud Architecture",
    duration: "10 weeks",
    level: "Advanced",
    icon: Cloud,
    desc: "Master cloud infrastructure design, container orchestration, and enterprise security.",
    topics: [
      "Cloud Infrastructure",
      "Microservices",
      "Containerization",
      "Serverless Computing",
      "Security Best Practices",
      "Performance Optimization",
    ],
  },
  {
    title: "Full Stack Web Development",
    duration: "12 weeks",
    level: "Intermediate",
    icon: Code,
    desc: "Comprehensive training in Next.js, React, Node.js, database design, and production deployment.",
    topics: [
      "Frontend Development",
      "Backend Development",
      "Database Design",
      "API Development",
      "Testing & Deployment",
      "Project Management",
    ],
  },
  {
    title: "Digital Marketing",
    duration: "8 weeks",
    level: "Beginner",
    icon: LineChart,
    desc: "Master technical SEO, paid acquisition, analytics, and conversion-focused growth strategy.",
    topics: [
      "SEO & SEM",
      "Social Media Marketing",
      "Content Marketing",
      "Email Marketing",
      "Analytics & Reporting",
      "Digital Marketing Strategy",
    ],
  },
  {
    title: "UI/UX Design",
    duration: "10 weeks",
    level: "Intermediate",
    icon: Palette,
    desc: "Build modern design systems, user research workflows, and interactive prototypes in Figma.",
    topics: [
      "Design Principles",
      "UI Design",
      "UX Research",
      "Prototyping",
      "Design Systems",
      "Portfolio Development",
    ],
  },
  {
    title: "IT Fundamentals",
    duration: "6 weeks",
    level: "Beginner",
    icon: Terminal,
    desc: "Build a rock-solid foundation in networking, Linux systems, cybersecurity, and IT operations.",
    topics: [
      "Computer Basics",
      "Networking Fundamentals",
      "Operating Systems",
      "Cybersecurity Basics",
      "Hardware & Software",
      "IT Support Skills",
    ],
  },
];

export default function TrainingPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "",
    background: "",
    honeypot: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (formData.honeypot) {
      setShowSuccess(true);
      return;
    }
    if (!formData.name.trim() || !formData.email.trim() || !formData.program) {
      setErrorMsg("Please fill in your name, email, and preferred program.");
      return;
    }
    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "training",
          name: formData.name,
          email: formData.email,
          program: formData.program,
          background: formData.background,
          utmData: getStoredUTM(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setShowSuccess(true);
      setFormData({ name: "", email: "", program: "", background: "", honeypot: "" });
    } catch {
      setErrorMsg("Could not submit enrollment. Please try again or reach us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="Training & Academy"
          title="Industry-Grade Engineering &"
          accent="AI Training Programs"
        >
          Hands-on cohorts led by practicing NetBots architects in Skardu and online, designed to turn
          ambitious talent into production-ready engineers, designers, and growth leaders.
        </PageHero>

        {/* Featured Masterclass Banner */}
        <section className="px-2 pt-3 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <div
              className={cn(
                container,
                "flex flex-col gap-6 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between",
              )}
            >
              <div>
                <p className="eyebrow text-xs text-brand">Flagship Cohort</p>
                <h2 className="mt-2 text-2xl font-medium sm:text-3xl">
                  The Founder Lab: 21-Day Masterclass
                </h2>
                <p className="mt-2 max-w-2xl text-ink-muted">
                  Build the company, not just the resume. Led personally by Syed Saqlain Abbas (Founder &amp; CEO) - Group Cohort &amp; 1-on-1 Mentorship.
                </p>
              </div>
              <Link href="/register/the-founder-lab-masterclass" className={cn(btn.light, "self-start lg:self-auto")}>
                Explore Founder Lab
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Programs Grid */}
        <section className={cn(container, "py-14 sm:py-20")}>
          <Eyebrow>Curriculum</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
            Core Technical &amp; Growth Tracks
          </h2>

          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <li
                  key={course.title}
                  className="flex flex-col rounded-3xl border border-border bg-surface p-7 transition-all hover:border-brand/40 hover:bg-card hover:shadow-card"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="rounded-full bg-card px-3 py-1 text-muted-foreground shadow-xs">
                        {course.duration}
                      </span>
                      <span className="rounded-full bg-brand-soft px-3 py-1 text-brand-strong">
                        {course.level}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 text-2xl font-medium text-foreground">{course.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{course.desc}</p>

                  <ul className="mt-6 grid grid-cols-2 gap-2 border-t border-border pt-5 text-xs text-muted-foreground">
                    {course.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-1.5">
                        <span className="size-1.5 shrink-0 rounded-full bg-brand-strong" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#enroll"
                    onClick={() => setFormData((prev) => ({ ...prev, program: course.title }))}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-strong hover:text-primary"
                  >
                    Apply for {course.title}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Corporate Training + Enrollment Form */}
        <section id="enroll" className="scroll-mt-24 px-2 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr]")}>
              <div className="flex flex-col justify-between rounded-3xl bg-ink p-8 text-ink-foreground sm:p-10">
                <div>
                  <span className="flex size-12 items-center justify-center rounded-xl bg-ink-raised text-brand">
                    <Users className="size-5" aria-hidden="true" />
                  </span>
                  <p className="eyebrow mt-6 text-xs text-brand">Corporate &amp; Cohort Training</p>
                  <h2 className="mt-3 text-3xl font-medium">Upskill Your Engineering Team</h2>
                  <p className="mt-4 leading-relaxed text-ink-muted">
                    Need custom AI, Next.js, or DevOps training for your organization? We design tailored
                    workshops and team bootcamps around your production stack.
                  </p>
                </div>

                <ul className="mt-8 space-y-3 border-t border-ink-border pt-6 text-sm text-ink-muted">
                  <li>• Live mentor code reviews &amp; architecture critiques</li>
                  <li>• Real production projects, not toy tutorials</li>
                  <li>• On-site in Skardu / Rawalpindi or live remote globally</li>
                </ul>
              </div>

              <div className="rounded-3xl bg-card p-7 shadow-card sm:p-10">
                {showSuccess ? (
                  <div role="status" className="py-12 text-center">
                    <CheckCircle2 className="mx-auto size-12 text-brand-strong" aria-hidden="true" />
                    <h3 className="mt-5 text-2xl font-medium">Enrollment Request Received</h3>
                    <p className="mt-3 text-muted-foreground">
                      Thank you for applying. Our admissions team will reach out with upcoming cohort dates and syllabus details.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowSuccess(false)}
                      className={cn(btn.dark, "mt-6")}
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <h2 className="text-2xl font-medium sm:text-3xl">Apply for Next Cohort</h2>
                    <input
                      type="text"
                      name="honeypot"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="t-name" className="block text-sm font-medium">
                          Full Name *
                        </label>
                        <input
                          id="t-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your name"
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="t-email" className="block text-sm font-medium">
                          Email Address *
                        </label>
                        <input
                          id="t-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="t-program" className="block text-sm font-medium">
                        Select Program *
                      </label>
                      <select
                        id="t-program"
                        required
                        value={formData.program}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                      >
                        <option value="" disabled>
                          Choose a training track
                        </option>
                        {courses.map((c) => (
                          <option key={c.title} value={c.title}>
                            {c.title} ({c.duration})
                          </option>
                        ))}
                        <option value="Corporate Team Training">Corporate Team Training</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="t-bg" className="block text-sm font-medium">
                        Current Experience / Goals
                      </label>
                      <textarea
                        id="t-bg"
                        rows={4}
                        value={formData.background}
                        onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                        placeholder="Tell us about your background and what you want to build..."
                        className="w-full rounded-xl border border-input bg-background p-3.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
                      />
                    </div>

                    {errorMsg ? (
                      <p role="alert" className="text-sm font-medium text-destructive">
                        {errorMsg}
                      </p>
                    ) : null}

                    <button type="submit" disabled={isSubmitting} className={cn(btn.dark, "w-full sm:w-auto")}>
                      {isSubmitting ? "Submitting..." : "Submit Application"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        <CtaBand
          title="Looking for custom enterprise software instead?"
          text="Book a free technical audit with our senior engineering leadership."
        />
      </main>

      <Footer />
    </div>
  );
}
