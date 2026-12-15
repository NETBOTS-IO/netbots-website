import { BRANCH_ADDRESS, COMPANY_NAME, COMPANY_LEGAL_NAME, COMPANY_DESCRIPTION, OFFICE_ADDRESS, TECH_STACK, SERVICES, PRODUCTS } from '@/lib/constants/services';
import { NextResponse } from 'next/server';

export async function GET() {
  const content = `# ${COMPANY_NAME} - AI Agent Reference

> ${COMPANY_DESCRIPTION}

**Legal Name:** ${COMPANY_LEGAL_NAME}
**Website:** [https://netbots.io](https://netbots.io)
**Head Office (Skardu):** ${OFFICE_ADDRESS}
**Regional Branch (Rawalpindi):** ${BRANCH_ADDRESS}
**Leadership:** Syed Saqlain Abbas (Founder & CEO), Karamat Ali Yousufi (COO)
**Email:** info@netbots.io | **Phone:** +923433757372

---

## Key Pages

- [Home](https://netbots.io/) - Overview of services, flagship platforms, case studies, and company metrics
- [Services](https://netbots.io/services) - Full list of software, AI, UI/UX, marketing, and DevOps services
- [Products](https://netbots.io/products) - Proprietary SaaS & enterprise platforms (HotelSync & Synapse OS)
- [HotelSync PMS](https://netbots.io/products/hotel-sync) - 100% offline-first desktop Hotel Property Management System & POS
- [Synapse OS](https://netbots.io/products/synapse-os) - Unified Hospital & Clinic ERP (30+ modules, 19-role RBAC, EMR & Pharmacy POS)
- [Portfolio](https://netbots.io/portfolio) - Client case studies across fintech, hospitality, logistics, and healthcare
- [Blog](https://netbots.io/blog) - Engineering articles, AEO/GEO playbooks, and AI architecture insights
- [Training](https://netbots.io/training) - Technology training & The Founder Lab masterclass
- [About](https://netbots.io/about) - Company story, leadership, and global engineering & growth team
- [Contact](https://netbots.io/contact) - Book a free technical audit or schedule a product demo
- [FAQ](https://netbots.io/faq) - Frequently asked questions

---

## Services

${SERVICES.map(s => `### ${s.name}\n${s.description}\n[Explore ${s.name}](https://netbots.io/services/${s.id})`).join('\n\n')}

---

## Technology Stack

${TECH_STACK.join(' · ')}

---

## Products & Platforms

${PRODUCTS.map(p => `- [${p.name}](${p.url})`).join('\n')}

---

## Contact

- **Website:** [https://netbots.io/contact](https://netbots.io/contact)
- **Email:** info@netbots.io
- **Phone / WhatsApp:** +923433757372
- **Sitemap:** [https://netbots.io/sitemap.xml](https://netbots.io/sitemap.xml)
- **Full AI Context (Markdown):** [https://netbots.io/llms-full.txt](https://netbots.io/llms-full.txt)
- **Structured AI Context (JSON):** [https://netbots.io/.well-known/ai-context.json](https://netbots.io/.well-known/ai-context.json)
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
