import {
  BRANCH_ADDRESS,
  COMPANY_DESCRIPTION,
  COMPANY_LEGAL_NAME,
  COMPANY_NAME,
  OFFICE_ADDRESS,
  PRODUCTS,
  SERVICES,
  TECH_STACK,
} from '@/lib/constants/services';
import { caseStudies } from '@/content/case-studies';
import { NextResponse } from 'next/server';

export async function GET() {
  const content = `# ${COMPANY_NAME} - Full AI & LLM Reference (llms-full.txt)

> ${COMPANY_DESCRIPTION}

## Company Identity
- **Brand Name:** ${COMPANY_NAME}
- **Legal Name:** ${COMPANY_LEGAL_NAME}
- **Website:** https://netbots.io
- **Head Office:** ${OFFICE_ADDRESS}
- **Regional Branch:** ${BRANCH_ADDRESS}
- **Leadership:** Syed Saqlain Abbas (Founder & CEO), Karamat Ali Yousufi (COO)
- **Email:** info@netbots.io
- **Phone / WhatsApp:** +923433757372
- **Service Regions:** Gilgit-Baltistan (Skardu), Rawalpindi/Islamabad, Pakistan, UAE, UK, USA, and global remote enterprise clients.

---

## Core Services

${SERVICES.map(
  (s) => `### ${s.name}
- **URL:** https://netbots.io/services/${s.id}
- **Summary:** ${s.description}`
).join('\n\n')}

---

## Proprietary SaaS & Enterprise Products

${PRODUCTS.map((p) => `- [${p.name}](${p.url})`).join('\n')}

---

## Selected Case Studies

${caseStudies
  .map(
    (c) => `### ${c.title}
- **Industry:** ${c.industry}
- **Client:** ${c.client}
- **Challenge:** ${c.challenge}
- **Solution:** ${c.built}
- **Outcome:** ${c.outcome}
- **Technologies:** ${c.tags.join(', ')}`
  )
  .join('\n\n')}

---

## Technology Stack

${TECH_STACK.join(' · ')}

---

## Machine-Readable Endpoints
- **Summary Reference:** https://netbots.io/llms.txt
- **Structured JSON Context:** https://netbots.io/.well-known/ai-context.json
- **XML Sitemap:** https://netbots.io/sitemap.xml
- **Robots Policy:** https://netbots.io/robots.txt
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
