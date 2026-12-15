import { LegalPage } from "@/components/site/LegalPage";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      lastUpdated="December 16, 2026"
      intro="These Terms & Conditions ('Terms') govern your access to and use of the website netbots.io, software platforms (including HotelSync and Synapse OS), technical audits, training programs, and engineering services provided by Net Bots (SMC-Private) Limited ('NetBots', 'we', 'us', or 'our'). By accessing our website or engaging our services, you agree to be bound by these Terms."
      sections={[
        {
          heading: "1. Eligibility & Authority",
          body: "By using our services or entering into a commercial engagement, you represent that you are at least 18 years of age and, if acting on behalf of a business or organization, that you have the legal authority to bind that entity to these Terms.",
        },
        {
          heading: "2. Scope of Services & Master Agreements",
          body: "NetBots provides custom software engineering, enterprise web architecture, applied AI agents, DevOps/cloud infrastructure, strategic digital marketing, SaaS products, and technology training. Specific project deliverables, timelines, service-level agreements (SLAs), and pricing are governed by a separate Statement of Work (SOW), Master Service Agreement (MSA), or product license agreement executed between the parties.",
          bullets: [
            "In the event of a conflict between these Terms and a signed MSA or SOW, the signed MSA or SOW shall prevail.",
            "Free technical or architecture audits are exploratory assessments and do not create an obligation to purchase services.",
          ],
        },
        {
          heading: "3. Client Responsibilities & Acceptable Use",
          body: "To enable timely delivery, clients agree to provide accurate requirements, timely feedback, and authorized access to relevant systems or environments. You agree not to misuse our website, APIs, or SaaS platforms.",
          bullets: [
            "You must not attempt to reverse-engineer, scrape, probe, or disrupt our infrastructure, security controls, or rate-limited endpoints.",
            "You are responsible for ensuring that any data, content, or third-party credentials supplied to NetBots do not infringe third-party rights or violate applicable laws.",
          ],
        },
        {
          heading: "4. Fees, Invoicing & Refunds",
          body: "Project milestones, SaaS subscriptions, and training fees are invoiced according to the applicable proposal, SOW, or checkout terms. Late payments may result in paused delivery or suspended platform access. Refund eligibility is governed by our Refund Policy at netbots.io/refund.",
        },
        {
          heading: "5. Intellectual Property Rights",
          body: "Ownership of deliverables and pre-existing technology is allocated clearly to protect both client investments and NetBots core engineering assets:",
          bullets: [
            "Custom Deliverables: Upon full and final payment of all applicable fees, custom application code and deliverables created specifically for a client under an SOW transfer to the client as specified in the agreement.",
            "NetBots Background IP: All pre-existing frameworks, reusable libraries, boilerplate architectures, AI orchestration templates, design systems, and proprietary SaaS platforms (including HotelSync and Synapse OS) remain the exclusive intellectual property of Net Bots (SMC-Private) Limited.",
            "Website Content: All trademarks, logos, copy, and visual assets on netbots.io are owned by NetBots and may not be reproduced without prior written consent.",
          ],
        },
        {
          heading: "6. Confidentiality & Non-Disclosure",
          body: "Both parties agree to treat non-public business, technical, architectural, and commercial information disclosed during discussions, audits, or active engagements as strictly confidential, using it solely to evaluate or perform the agreed services.",
        },
        {
          heading: "7. AI Systems & Third-Party Services",
          body: "Where engagements involve AI agents, large language models, or third-party integrations (such as cloud providers, payment gateways, or CMS platforms), outputs are subject to the probabilistic nature of AI and the uptime/terms of respective third-party providers. Clients remain responsible for human-in-the-loop review of critical business, medical, financial, or legal decisions.",
        },
        {
          heading: "8. Warranties & Limitation of Liability",
          body: "Except as expressly stated in a signed SOW or SLA, our website and services are provided on an 'as-is' and 'as-available' basis. To the maximum extent permitted by applicable law:",
          bullets: [
            "NetBots shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, data, or business interruption.",
            "NetBots' total aggregate liability arising out of or relating to any claim shall not exceed the total fees actually paid by you to NetBots for the specific service giving rise to the claim during the three (3) months preceding the event.",
          ],
        },
        {
          heading: "9. Suspension & Termination",
          body: "Either party may terminate an engagement in accordance with the notice and cure provisions of the applicable SOW/MSA. NetBots reserves the right to suspend website or SaaS access immediately in the event of material breach, non-payment, or security abuse.",
        },
        {
          heading: "10. Governing Law, Disputes & Contact",
          body: "These Terms are governed by and construed in accordance with the laws of the Islamic Republic of Pakistan. Parties agree to attempt good-faith informal resolution before initiating formal proceedings in the competent courts of Pakistan. For legal notices or questions, contact info@netbots.io.",
        },
      ]}
    />
  );
}
