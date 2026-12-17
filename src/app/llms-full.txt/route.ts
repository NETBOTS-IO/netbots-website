import { NextResponse } from "next/server";
import { aiBotVariants, caseStudies, nicheOverviews, portfolioProjects } from "@/content/case-studies";
import {
  aboutFaqs,
  company,
  departmentHeads,
  faqs,
  leaders,
  principles,
  products,
  stats,
  teamMembers,
  techStack,
} from "@/content/site";
import { servicesData } from "@/content/servicesData";

export const revalidate = 3600;

export async function GET() {
  const servicesSection = servicesData
    .map((s) => {
      const capabilitiesText = s.capabilities
        .map((c) => `  - **${c.title}:** ${c.description}`)
        .join("\n");

      const processText = s.process
        .map(
          (p) =>
            `  - **Step ${p.step} (${p.phaseLabel}) ${p.title}:** ${p.description} Deliverables: ${p.deliverables.join(", ")}.`,
        )
        .join("\n");

      const impactText = s.impactPoints.map((pt) => `  - ${pt}`).join("\n");
      const faqText = s.faqs.map((f) => `  - **Q:** ${f.q}\n    **A:** ${f.a}`).join("\n");

      return `### ${s.number}. ${s.title} (${s.badge})
- **URL:** https://netbots.io/services/${s.slug}
- **Overview:** ${s.summary}
- **Ideal For:** ${s.idealFor}
- **Key Highlights:** ${s.highlights.map((h) => `${h.label}: ${h.value}`).join(" | ")}
- **Scope & What We Build:**
${capabilitiesText}
- **Step-by-Step Execution Process:**
${processText}
- **Business Impact:**
${impactText}
- **Core Tools & Technologies:** ${s.tools.join(", ")}
- **Service FAQs:**
${faqText}`;
    })
    .join("\n\n");

  const productsSection = products
    .map(
      (p) => `### ${p.name} (${p.tagline})
- **URL:** ${p.link ? `https://netbots.io${p.link.href}` : `https://netbots.io/products#${p.id}`}
- **Target Audience:** ${p.target}
- **Overview:** ${p.description}`,
    )
    .join("\n\n");

  const techSection = techStack
    .map(
      (g) =>
        `- **${g.category}:** ${g.items.map((i) => `${i.name} (${i.note})`).join("; ")}`,
    )
    .join("\n");

  const leadershipSection = leaders
    .map((l) => `- **${l.name} (${l.role}):** ${l.bio}`)
    .join("\n");

  const deptHeadsSection = departmentHeads
    .map((m) => `- **${m.name} (${m.role}, ${m.department}):** ${m.bio ?? ""}`)
    .join("\n");

  const coreTeamSection = teamMembers
    .map((m) => `- **${m.name}:** ${m.role} (${m.department})`)
    .join("\n");

  const caseStudiesSection = caseStudies
    .map(
      (c) =>
        `- **${c.title} (${c.industry}):** Challenge: ${c.challenge} Solution: ${c.built} Outcome: ${c.outcome} Stack: ${c.tags.join(", ")}.`,
    )
    .join("\n");

  const nichesSection = nicheOverviews
    .map(
      (n) =>
        `- **${n.category} (${n.projectCount}, ${n.regions}):** ${n.headline}. Highlights: ${n.highlights.join("; ")}.`,
    )
    .join("\n");

  const portfolioSection = portfolioProjects
    .map(
      (p) =>
        `- **${p.title} (${p.category} | ${p.region} | ${p.projectType}):** ${p.summary} Solution: ${p.solution} Impact: ${p.impact}`,
    )
    .join("\n");

  const botsSection = aiBotVariants
    .map(
      (b) =>
        `- **${b.title} (${b.subtitle}):** ${b.description} Capabilities: ${b.capabilities.join("; ")}.`,
    )
    .join("\n");

  const allFaqs = [...faqs, ...aboutFaqs]
    .map((f) => `- **Q:** ${f.q}\n  **A:** ${f.a}`)
    .join("\n");

  const content = `# ${company.name} - Full AI & LLM Reference (llms-full.txt)

> ${company.tagline}

## Company Identity & Reach
- **Brand Name:** ${company.name}
- **Legal Name:** ${company.legalName}
- **Website:** https://netbots.io
- **Head Office (Skardu):** ${company.address}, Pakistan
- **Regional Branch (Rawalpindi):** ${company.branchAddress}, Pakistan
- **Global Coverage:** Serving enterprises across Pakistan, UAE, UK, Sweden, Norway, Europe, and North America
- **Key Metrics:** ${stats.map((s) => `${s.value}${s.suffix} ${s.label}`).join(" | ")}
- **Verified Ratings:** Trustpilot 3.8/5.0 (https://www.trustpilot.com/review/netbots.io) | Google Reviews 5.0/5.0 across 5 reviews | Clutch Verified Agency Profile (https://clutch.co/profile/netbots-smc-private)
- **Email:** ${company.email}
- **Phone / WhatsApp:** ${company.whatsapp} (${company.whatsappUrl})

---

## Core Services (Overview, Execution Process & Deliverables)

NetBots is technology-agnostic for custom software and web builds, selecting the best stack for each client's scale, security, and operational constraints rather than locking clients into one vendor or framework.

${servicesSection}

--- 

## Engagement & Collaboration Models
- **Turnkey Project Delivery (Fixed Scope):** End-to-end delivery of custom software, websites, mobile apps, or AI chatbots with weekly live staging demos in 4 to 12 weeks.
- **Embedded Engineering Pod (Dedicated Team):** Full-stack engineers, AI specialists, and UI/UX designers integrated directly into your Slack, Jira, or Linear sprints.
- **Revenue, AI & SRE Retainer:** Ongoing SEO/AEO, paid acquisition (Google & Meta Ads), AI agent optimization, and 24/7 DevOps monitoring tied to business KPIs.

---

## Proprietary SaaS & Enterprise Products

${productsSection}

### HotelSync v1.3.0 Highlights
- 100% offline-first desktop Property Management System (PMS) and POS with 0ms real-time multi-PC LAN sync.
- Modules include Check-In & Multi-Room Bookings, Company Block Room Booking, Vehicle Registry & Fleet Management, Configurable Hotel Policies & No-Show Automation, Restaurant POS, Accounting Ledger, HR & Payroll, OTA Channel Manager (Booking.com, Agoda, Bookme.pk), and Daily WhatsApp Owner Reports.
- Licensing: Flexible custom licensing and lifetime ownership options available via consultation at https://netbots.io/products/hotel-sync.

---

## Technology Stack (All Domains)

${techSection}

---

## Selected Case Studies & 50+ Project Portfolio

### Flagship Case Studies
${caseStudiesSection}

### 50+ Projects Across 7 Specialized Niches
${nichesSection}

### Detailed Niche Projects
${portfolioSection}

### AI Bot Variants Built by NetBots
${botsSection}

---

## Leadership & Multidisciplinary Team

### Executive Leadership
${leadershipSection}

### Department & Global Leadership
${deptHeadsSection}

### Core Engineering, Design, Marketing & Business Development Team
${coreTeamSection}

### Operating Philosophy
${principles.map((p) => `- **${p.title}:** ${p.text}`).join("\n")}

---

## Training & Masterclasses
- **Engineering & AI Training Programs:** https://netbots.io/training (Full-Stack Engineering, AI Automation, and Enterprise Growth tracks).
- **The Founder Lab (21-Day Masterclass):** https://netbots.io/register/the-founder-lab-masterclass (Led by Syed Saqlain Abbas covering Development, Automation, Sales, and Leadership).

---

## Frequently Asked Questions
${allFaqs}

---

## Key Website Pages & Machine-Readable Endpoints
- **Home:** https://netbots.io/
- **Services Overview:** https://netbots.io/services
- **Free Architecture Audit:** https://netbots.io/audit
- **Products Overview:** https://netbots.io/products
- **Portfolio & Case Studies:** https://netbots.io/portfolio
- **Engineering Insights:** https://netbots.io/blog
- **About & Team:** https://netbots.io/about
- **Careers:** https://netbots.io/careers
- **Contact:** https://netbots.io/contact
- **FAQ:** https://netbots.io/faq
- **Privacy Policy:** https://netbots.io/privacy
- **Terms of Service:** https://netbots.io/terms
- **Refund Policy:** https://netbots.io/refund
- **Cookie Policy:** https://netbots.io/cookies
- **XML Sitemap:** https://netbots.io/sitemap.xml
- **Summary Reference:** https://netbots.io/llms.txt
- **Structured JSON Context:** https://netbots.io/.well-known/ai-context.json
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
    },
  });
}
