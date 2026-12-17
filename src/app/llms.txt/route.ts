import { NextResponse } from "next/server";
import { company, products } from "@/content/site";
import { servicesData } from "@/content/servicesData";

export const revalidate = 3600;

export async function GET() {
  const serviceLinks = servicesData
    .map((s) => `- [${s.title}](https://netbots.io/services/${s.slug}): ${s.summary}`)
    .join("\n");

  const productLinks = products
    .map((p) => {
      const url = p.link ? `https://netbots.io${p.link.href}` : `https://netbots.io/products#${p.id}`;
      return `- [${p.name}](${url}): ${p.tagline}. ${p.description}`;
    })
    .join("\n");

  const content = `# ${company.name}

> ${company.tagline}

NetBots (Net Bots (SMC-Private) Limited) has delivered 50+ projects across Pakistan, the United Kingdom, Sweden, Norway, Europe, and North America. Headquartered in Skardu with a branch in Rawalpindi, NetBots specializes in technology-agnostic custom software, web and mobile development, AI automation and chatbots, and full-funnel organic and paid revenue marketing.

## Core Services

${serviceLinks}

## Proprietary Products

${productLinks}

## Key Pages

- [Home](https://netbots.io/): Overview of NetBots engineering, AI automation, case studies, and enterprise metrics.
- [Services Overview](https://netbots.io/services): Overview of all 8 services, collaboration models, and 50+ technology stack.
- [Portfolio & Case Studies](https://netbots.io/portfolio): 50+ projects across Hospitality & Tourism, Healthcare & Blockchain, Sweden/Norway Automotive Marketplaces, Norway Accounting, Custom E-Commerce, AI Bots, and Growth Marketing.
- [Insights & Articles](https://netbots.io/blog): Engineering playbooks on Next.js performance, autonomous AI agents, SEO/AEO growth, and agency operations.
- [About & Leadership](https://netbots.io/about): Company story, executive leadership, department heads, regional directors, and engineering team.
- [Free Architecture Audit](https://netbots.io/audit): Book a technical, AI, or growth audit with NetBots engineering leads.
- [Training & Masterclasses](https://netbots.io/training): Developer training tracks and The Founder Lab 21-day masterclass.
- [Contact Us](https://netbots.io/contact): Reach NetBots via web inquiry, email (info@netbots.io), or WhatsApp (+92 343 3757372).

## Optional

- [Full Extended LLM Documentation](https://netbots.io/llms-full.txt): Complete service execution steps, deliverables, FAQs, 50+ project breakdowns, 4 AI bot variants, full tech stack, and leadership bios.
- [Structured AI Context JSON](https://netbots.io/.well-known/ai-context.json): Machine-readable JSON catalog of services, products, ratings, and leadership.
- [XML Sitemap](https://netbots.io/sitemap.xml): Full list of indexed pages and articles.
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
    },
  });
}
