import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, PageHero, container } from "@/components/site/ui";
import { TechBadge } from "@/components/site/TechBadge";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { ProfessionalServiceSchema } from "@/components/structured-data/ProfessionalServiceSchema";
import { cn } from "@/lib/utils";

const serviceData: Record<
  string,
  {
    title: string;
    metaTitle: string;
    metaDescription: string;
    desc: string;
    stack: string[];
    approach: string;
    impact: string;
  }
> = {
  "software-dev": {
    title: "Custom Web & System Architecture",
    metaTitle: "Custom Web Development & System Architecture Services | NetBots Pakistan",
    metaDescription:
      "NetBots engineers scalable MERN-stack web platforms, PWAs, and enterprise portals with SSR for near-instant load times. Based in Skardu, Gilgit-Baltistan - serving clients globally. Book a free audit.",
    desc: "Progressive Web Apps (PWAs) and enterprise portals with Server-Side Rendering (SSR) for near-instant load times.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Prisma ORM",
      "Tailwind CSS",
      "GraphQL",
      "Redis",
    ],
    approach:
      "We architect from the ground up, using no templates and no shortcuts. Every system is built for your specific scale, security, and performance requirements using the MERN stack and modern SSR frameworks.",
    impact:
      "Higher search rankings, zero user drop-off from lag, and a UI/UX built to convert visitors into customers.",
  },
  "ai-automation": {
    title: "AI Integration & Autonomous Workflows",
    metaTitle: "AI Automation & Agentic Workflow Services | NetBots Pakistan",
    metaDescription:
      "Bespoke AI agents, LLM integrations, and local-first models built for your business. NetBots deploys intelligent automation that runs 24/7 without manual bottlenecks. Book a free AI audit.",
    desc: "Bespoke AI agents built around your specific business context, from intelligent customer service to automated data pipelines.",
    stack: [
      "OpenAI / Claude / Gemini",
      "LangGraph",
      "LangChain",
      "Ollama (Local-First)",
      "PyTorch",
      "Python / FastAPI",
      "RAG & Vector DBs",
      "n8n / MCP Agents",
      "Hugging Face",
    ],
    approach:
      "We deploy AI that respects your data. Local-first models process sensitive information without ever routing through third-party providers, which is critical for finance and healthcare clients.",
    impact:
      "Drastic reduction in operational overhead; your business runs 24/7 on real-time, data-driven decisions without human bottlenecks.",
  },
  marketing: {
    title: "Data-Driven Digital Marketing",
    metaTitle: "Data-Driven Digital Marketing & SEO Services | NetBots Pakistan",
    metaDescription:
      "Enterprise SEO, precision PPC, and conversion rate optimization engineered to drive measurable revenue. NetBots builds dominant digital footprints in Gilgit-Baltistan and globally.",
    desc: "Full-funnel SEO, precision PPC, and conversion rate optimization (CRO), mapping complete customer psychology from first click to final conversion.",
    stack: [
      "Technical SEO & Schema",
      "AEO / GEO Optimization",
      "Google Analytics 4",
      "Google Search Console",
      "Google & Meta Ads",
      "Microsoft Clarity",
      "Semrush / Ahrefs",
      "CRO & Funnel Testing",
    ],
    approach:
      "We don't guess; we map. Every campaign is built on customer intent data, deep SERP analysis, and conversion funnel architecture that turns clicks into revenue.",
    impact:
      "A predictable, scalable pipeline of qualified leads and a dominant digital footprint in your target market.",
  },
  devops: {
    title: "Secure Infrastructure & DevOps",
    metaTitle: "Secure Cloud Infrastructure & DevOps Services | NetBots Pakistan",
    metaDescription:
      "Docker containerization, Nginx reverse proxies, Linux security hardening, and zero-downtime CI/CD pipelines. NetBots engineers resilient cloud infrastructure.",
    desc: "Automated SSL deployment, isolated container environments, and robust database management for maximum enterprise uptime.",
    stack: [
      "Docker",
      "Kubernetes",
      "Nginx",
      "Linux Hardening",
      "GitHub Actions CI/CD",
      "Cloudflare WAF & CDN",
      "AWS / DigitalOcean",
      "Terraform",
    ],
    approach:
      "Infrastructure as code, containerized microservices, and hardened security protocols. We build resilient systems engineered to scale seamlessly under heavy traffic.",
    impact:
      "Maximum uptime, hardened enterprise data security, and seamless auto-scaling during traffic spikes.",
  },
  "ui-ux": {
    title: "UI/UX Design & Product Strategy",
    metaTitle: "UI/UX Design & User Experience Engineering | NetBots Pakistan",
    metaDescription:
      "Human-centric UI/UX design, interactive prototypes, and design systems built to maximize conversion and user retention. Book a design consultation with NetBots.",
    desc: "User-centered interface design, interactive design systems, and friction-free user journeys engineered to maximize conversion.",
    stack: [
      "Figma",
      "Design Systems",
      "Framer Motion",
      "WCAG 2.2 AA",
      "Tailwind Architecture",
      "Interactive Prototyping",
      "Storybook",
      "UX Heatmaps & A/B Testing",
    ],
    approach:
      "We combine behavioral psychology with modern aesthetic principles to craft digital interfaces that feel fluid, responsive, and intuitive.",
    impact:
      "Higher user engagement, reduced bounce rates, and intuitive workflows that drive customer retention and satisfaction.",
  },
};

export async function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = serviceData[slug];

  if (!data) {
    return {
      title: "Service Not Found | NetBots",
      robots: { index: false },
    };
  }

  const canonicalUrl = `https://netbots.io/services/${slug}`;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: canonicalUrl,
      siteName: "NetBots",
      type: "website",
      images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
      images: ["https://netbots.io/twitter-image.jpg"],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = serviceData[slug];

  if (!data) notFound();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ProfessionalServiceSchema
        name={data.title}
        description={data.desc}
        url={`https://netbots.io/services/${slug}`}
      />
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io/" },
          { name: "Services", item: "https://netbots.io/services" },
          { name: data.title, item: `https://netbots.io/services/${slug}` },
        ]}
      />
      <Header />

      <main>
        <PageHero eyebrow="Service" title={data.title}>
          <p>{data.desc}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {data.stack.map((tech) => (
              <li key={tech}>
                <TechBadge name={tech} variant="dark" />
              </li>
            ))}
          </ul>
        </PageHero>

        <section className={cn(container, "py-14 sm:py-20")}>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="card-hover rounded-3xl bg-surface p-8 sm:p-10">
              <p className="eyebrow text-xs text-brand-strong">Our Approach</p>
              <p className="mt-4 text-lg leading-relaxed text-foreground">{data.approach}</p>
            </div>
            <div className="card-hover rounded-3xl bg-ink p-8 text-ink-foreground sm:p-10">
              <p className="eyebrow text-xs text-brand">Business Impact</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">{data.impact}</p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-surface p-8 sm:p-10">
            <p className="eyebrow text-xs text-brand-strong">Tools, Stack &amp; Advanced Frameworks</p>
            <h2 className="mt-2 text-2xl font-medium text-foreground">
              Top-Rated Technologies We Use for {data.title}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {data.stack.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title="Not sure which service fits?"
          text="Book a free architecture audit and we'll recommend the right approach for your challenge."
        />
      </main>

      <Footer />
    </div>
  );
}
