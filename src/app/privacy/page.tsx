import { LegalPage } from "@/components/site/LegalPage";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="December 16, 2026"
      intro="Net Bots (SMC-Private) Limited ('NetBots', 'we', 'us', or 'our') is committed to protecting the privacy, confidentiality, and security of personal and enterprise data. This Privacy Policy explains how we collect, use, store, share, and safeguard information across netbots.io, our contact and audit forms, and our software platforms."
      sections={[
        {
          heading: "1. Data Controller & Contact Details",
          body: "The data controller responsible for your personal information is Net Bots (SMC-Private) Limited, headquartered in Skardu, Gilgit-Baltistan, with a regional office in Rawalpindi, Pakistan. For any privacy-related requests, contact our Data Compliance Officer at privacy@netbots.io.",
        },
        {
          heading: "2. Information We Collect",
          body: "We collect only the information necessary to respond to your inquiries, deliver engineering services, and maintain website reliability:",
          bullets: [
            "Information You Provide: Full name, work email address, phone/WhatsApp number, company name, project scope, budget/timeline selections, career/application details, and messages submitted via our contact, audit, demo, or training forms.",
            "Technical & Usage Data: Browser type, device characteristics, pages visited, referral URLs, and UTM campaign parameter, ollected via Google Analytics 4 and Microsoft Clarity only when you grant analytics consent.",
            "Security & Server Logs: IP addresses and request metadata processed transiently for rate-limiting, abuse prevention, and infrastructure security.",
          ],
        },
        {
          heading: "3. Legal Bases & How We Use Information",
          body: "We process personal data strictly on lawful base, ontractual necessity, legitimate business interests, legal compliance, or your explicit consent:",
          bullets: [
            "Responding to strategy call, technical audit, product demo, and admission requests.",
            "Preparing proposals, statements of work, and delivering contracted software or marketing services.",
            "Measuring website performance and user experience (subject to your cookie consent preferences).",
            "Protecting our platform against spam, automated abuse, and unauthorized access.",
          ],
        },
        {
          heading: "4. Data Sovereignty & AI Processing",
          body: "Our applied AI engineering prioritizes data sovereignty and strict tenant isolation:",
          bullets: [
            "We do not sell, rent, or use confidential client operational datasets to train public third-party foundation models.",
            "Where enterprise clients deploy private or local-first AI agents, data remains within the client's designated VPC, on-premise server, or approved isolated environment.",
          ],
        },
        {
          heading: "5. Cookies & Consent Management",
          body: "We implement Google Consent Mode v2 with analytics and advertising storage denied by default until you make a choice in our Cookie Banner. You can accept, reject optional cookies, or customize categories at any time via the 'Cookie Preferences' link in our footer. For full details, see our Cookie Policy at netbots.io/cookies.",
        },
        {
          heading: "6. Data Sharing & Sub-Processors",
          body: "We never sell your personal data. We share information only with trusted infrastructure and operational sub-processors bound by confidentiality obligations, or when required by law:",
          bullets: [
            "Cloud hosting, CDN, and content management infrastructure (e.g., Sanity CMS, transactional SMTP mail servers, and our internal CRM webhook).",
            "Analytics providers (Google Analytics 4, Microsoft Clarity) strictly when consented.",
            "Legal or regulatory authorities if compelled by valid legal process.",
          ],
        },
        {
          heading: "7. Data Retention & International Transfers",
          body: "We retain inquiry and client records only as long as necessary to fulfill the purpose for which they were collected, maintain active business relationships, or comply with statutory accounting and legal obligations. Because we serve global clients (Pakistan, UK, Europe, UAE, North America), data may be processed in jurisdictions where our team or cloud sub-processors operate, with appropriate safeguards in place.",
        },
        {
          heading: "8. Security Measures",
          body: "We enforce defense-in-depth security controls across our stack, including HTTPS/TLS encryption in transit, HSTS, strict Content Security Policy (CSP) headers, input validation, rate limiting, role-based access control (RBAC), and isolated database/container environments.",
        },
        {
          heading: "9. Your Privacy Rights",
          body: "Depending on your jurisdiction (including GDPR, UK GDPR, CCPA, and applicable Pakistani data protection principles), you have the right to:",
          bullets: [
            "Request access to the personal data we hold about you.",
            "Request correction of inaccurate or incomplete information.",
            "Request deletion ('right to be forgotten') or restriction of processing, subject to legal retention obligations.",
            "Withdraw cookie or marketing consent at any time without affecting prior lawful processing.",
          ],
        },
        {
          heading: "10. Children's Privacy & Policy Updates",
          body: "Our services are directed to businesses and professionals and are not intended for individuals under 16 years of age. We may update this Privacy Policy periodically; the 'Last updated' date at the top reflects the latest revision. To exercise any rights, email privacy@netbots.io.",
        },
      ]}
    />
  );
}
