import {
  Bot,
  Code2,
  Globe,
  MessageSquareCode,
  Palette,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type ServiceCapability = {
  title: string;
  description: string;
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  phaseLabel: string;
  description: string;
  deliverables: string[];
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type ServiceItem = {
  id: string;
  slug: string;
  number: string;
  badge: string;
  title: string;
  shortTitle: string;
  summary: string;
  idealFor: string;
  overviewBullets: string[];
  icon: LucideIcon;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  highlights: Array<{ label: string; value: string }>;
  stackNote?: string;
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilities: ServiceCapability[];
  processTitle: string;
  processSubtitle: string;
  process: ServiceProcessStep[];
  impactTitle: string;
  impactPoints: string[];
  tools: string[];
  faqs: ServiceFaq[];
};

export const servicesData: ServiceItem[] = [
  {
    id: "custom-software",
    slug: "custom-software",
    number: "01",
    badge: "Technology-Agnostic",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    summary:
      "Tailored software built for your company's exact workflows, with zero lock-in to any single language, framework, or vendor.",
    idealFor: "Enterprises, SMEs, multi-branch operations, and startups outgrowing spreadsheets or rigid SaaS.",
    overviewBullets: [
      "Custom ERPs, CRMs, inventory, billing & operations portals",
      "Technology-agnostic architecture chosen around your needs",
      "Web, Windows/Mac desktop, offline LAN sync & cloud deployments",
    ],
    icon: Code2,
    metaTitle: "Custom Software Development for Companies | NetBots",
    metaDescription:
      "Technology-agnostic custom software development for companies. NetBots engineers ERPs, CRMs, desktop apps, and scalable SaaS platforms tailored to your exact workflows.",
    heroSubtitle:
      "We do not force your business into rigid templates or a single preset technology. Whether your company needs a cloud platform, offline desktop software, or a unified ERP and CRM, we select the right stack for your scale, security, and budget.",
    highlights: [
      { label: "Stack Approach", value: "100% Agnostic" },
      { label: "Code & IP", value: "Full Ownership" },
      { label: "Delivery Cycle", value: "4-12 Weeks" },
    ],
    stackNote:
      "We are not locked into one language or framework. Below are the proven web, backend, desktop, and database stacks we select from based on your exact requirements.",
    capabilitiesTitle: "What We Build for Your Company",
    capabilitiesSubtitle:
      "Software designed around how your departments actually operate, replacing manual spreadsheets and disconnected tools.",
    capabilities: [
      {
        title: "Enterprise ERPs, CRMs & Operations Portals",
        description:
          "Role-based internal systems for finance, HR, inventory, billing, dispatch, and multi-branch reporting, built around your exact approval rules and compliance workflows.",
      },
      {
        title: "Technology-Agnostic Architecture Selection",
        description:
          "Need a high-speed Next.js web app, a Python or FastAPI backend, a Go or Rust service, or an offline Windows LAN desktop application? We pick the right tool for the job instead of forcing one stack.",
      },
      {
        title: "Unified APIs & Third-Party Integrations",
        description:
          "Connect payment gateways, biometric attendance, WhatsApp notifications, accounting ledgers, and partner APIs into a single reliable source of truth.",
      },
      {
        title: "Complete Source Code & IP Ownership",
        description:
          "No recurring per-seat SaaS taxes or locked-in proprietary platforms. You own the clean, documented codebase, database schema, and deployment pipelines.",
      },
    ],
    processTitle: "How We Build Custom Software: Step by Step",
    processSubtitle:
      "A structured, transparent engineering lifecycle that eliminates guesswork and keeps stakeholders aligned every week.",
    process: [
      {
        step: "01",
        title: "Operational Discovery & Requirements Blueprint",
        phaseLabel: "Week 1",
        description:
          "We shadow your key workflows, audit existing spreadsheets or legacy tools, map user roles and permissions, and lock down clear functional requirements before writing code.",
        deliverables: [
          "Workflow & bottleneck audit",
          "User roles & permissions matrix",
          "Milestone roadmap & fixed scope",
        ],
      },
      {
        step: "02",
        title: "Technology Selection & System Architecture",
        phaseLabel: "Week 1-2",
        description:
          "Based on offline or online needs, concurrency, and long-term cost, we select the ideal tech stack, design the database schema, and prototype core screens for sign-off.",
        deliverables: [
          "Stack & infrastructure recommendation",
          "Database ERD & API contracts",
          "Interactive UI/UX screen prototypes",
        ],
      },
      {
        step: "03",
        title: "Iterative Sprint Engineering & Weekly Demos",
        phaseLabel: "Weeks 3-8",
        description:
          "Our engineers build in focused 1- to 2-week sprints with strict type safety, automated tests, and live staging builds so your team tests real features continuously.",
        deliverables: [
          "Weekly working staging builds",
          "Clean version-controlled repository",
          "API & module integration",
        ],
      },
      {
        step: "04",
        title: "QA Testing, Security Hardening & Data Migration",
        phaseLabel: "Weeks 8-10",
        description:
          "End-to-end automated and manual QA, role-access auditing, load testing, and clean migration of your historical customer, invoice, or inventory records.",
        deliverables: [
          "Automated E2E & integration test pass",
          "Security & backup verification",
          "Zero-loss legacy data import",
        ],
      },
      {
        step: "05",
        title: "Production Rollout, Staff Training & Support",
        phaseLabel: "Launch & Beyond",
        description:
          "Zero-downtime deployment to your cloud or on-premise servers, hands-on training sessions for your staff, complete documentation, and ongoing SLA support.",
        deliverables: [
          "Live production deployment",
          "Team onboarding & SOP guides",
          "Monitoring & post-launch SLA",
        ],
      },
    ],
    impactTitle: "Why Companies Choose Custom Engineering Over Off-the-Shelf",
    impactPoints: [
      "Eliminate recurring per-user SaaS subscription bloat as your team grows.",
      "Zero manual copy-pasting between disconnected accounting, sales, and inventory tools.",
      "Built-in audit logs, role-based access control, and full data sovereignty.",
      "Architecture that scales smoothly when you add new branches, regions, or modules.",
    ],
    tools: [
      "TypeScript",
      "Next.js 16",
      "React 19",
      "Node.js",
      "Python",
      "FastAPI",
      "Go",
      "Rust",
      "PostgreSQL",
      "MongoDB",
      "Electron",
      "Docker",
      "Prisma ORM",
    ],
    faqs: [
      {
        q: "Are we locked into a specific programming language or framework?",
        a: "No. We are completely technology-agnostic. Depending on your requirements (cloud SaaS, offline desktop LAN software, mobile apps, or high-concurrency APIs), we recommend the exact language, framework, and database that fits best.",
      },
      {
        q: "Do we own 100% of the source code and database?",
        a: "Yes. Upon completion, you retain full intellectual property ownership of the source code, database schema, and documentation with zero vendor lock-in.",
      },
      {
        q: "Can you integrate with our existing accounting, ERP, or biometric hardware?",
        a: "Yes. We regularly build custom bridges and APIs to connect payment gateways, biometric devices, WhatsApp Business gateways, and existing databases.",
      },
      {
        q: "How do we track progress during development?",
        a: "You receive weekly sprint demos on a live staging environment, transparent task tracking, and direct communication with your engineering lead.",
      },
    ],
  },
  {
    id: "software-dev",
    slug: "software-dev",
    number: "02",
    badge: "Speed, SEO & Conversion",
    title: "Website Development",
    shortTitle: "Website Development",
    summary:
      "Fast, high-converting business websites, web portals, headless CMS platforms, and e-commerce stores built to rank and convert.",
    idealFor: "Growing businesses, B2B enterprises, SaaS brands, and e-commerce stores needing credibility and leads.",
    overviewBullets: [
      "Sub-second page speed & 95+ Core Web Vitals scores",
      "Technical SEO, structured schema & conversion-focused UX",
      "Easy-to-edit CMS (Sanity, Payload, WordPress) & WooCommerce",
    ],
    icon: Globe,
    metaTitle: "Website Development Services | NetBots",
    metaDescription:
      "Custom website development, business portals, headless CMS, and e-commerce stores engineered for sub-second speed, technical SEO, and lead generation.",
    heroSubtitle:
      "Your website is your highest-leverage salesperson. We build fast, distinctive websites, portals, and e-commerce stores without bloated templates so visitors load in milliseconds, trust your brand immediately, and convert into inquiries.",
    highlights: [
      { label: "Performance", value: "95+ Lighthouse" },
      { label: "Architecture", value: "SEO & AEO Ready" },
      { label: "Editing", value: "CMS Powered" },
    ],
    stackNote:
      "From modern Next.js SSR platforms and headless Sanity or Payload studios to custom WordPress and WooCommerce builds, we pick the web stack that fits your publishing workflow.",
    capabilitiesTitle: "Web Platforms Engineered to Perform",
    capabilitiesSubtitle:
      "Every page is built with clean semantic markup, intentional visual hierarchy, and fast server-rendered delivery.",
    capabilities: [
      {
        title: "Custom Corporate & B2B Brand Websites",
        description:
          "Distinctive, human-crafted web experiences that position your company as an industry leader rather than looking like a generic stock template.",
      },
      {
        title: "Headless CMS & Multi-Author Publishing",
        description:
          "Empower your marketing team to launch landing pages, case studies, and SEO articles in minutes via Sanity, Payload CMS, or hardened WordPress.",
      },
      {
        title: "Custom Web Portals & Client Dashboards",
        description:
          "Authenticated customer portals, booking engines, vendor dashboards, and real-time self-service workflows built for desktop and mobile.",
      },
      {
        title: "Technical SEO, Schema & Analytics Readiness",
        description:
          "Clean URL architecture, JSON-LD structured data, OpenGraph tags, XML sitemaps, GA4/Clarity consent tracking, and CRM lead webhooks baked into every build.",
      },
    ],
    processTitle: "How We Deliver High-Converting Websites",
    processSubtitle:
      "Combining brand positioning, UX design, modern frontend engineering, and technical SEO in one cohesive workflow.",
    process: [
      {
        step: "01",
        title: "Positioning, Sitemap & Keyword Architecture",
        phaseLabel: "Week 1",
        description:
          "We map your buyer personas, target search intent, conversion goals, and information architecture so every route has a clear business purpose.",
        deliverables: [
          "Site map & conversion funnel plan",
          "Keyword & page-intent mapping",
          "Messaging & wireframe structure",
        ],
      },
      {
        step: "02",
        title: "UI/UX Design System & Copy Alignment",
        phaseLabel: "Week 2",
        description:
          "We design custom typography, color tokens, responsive layouts, and interactive components tailored to your brand, reviewed in Figma before coding.",
        deliverables: [
          "Custom visual design system",
          "Desktop & mobile responsive layouts",
          "Conversion CTA & form placements",
        ],
      },
      {
        step: "03",
        title: "Clean Frontend & CMS Engineering",
        phaseLabel: "Weeks 3-5",
        description:
          "We build fast, accessible components with optimized images, smooth animations, dynamic CMS schemas, and direct CRM and email lead pipelines.",
        deliverables: [
          "Production SSR/SSG codebase",
          "Configured CMS collections",
          "CRM & SMTP lead form routing",
        ],
      },
      {
        step: "04",
        title: "Core Web Vitals, SEO Schema & Cross-Browser QA",
        phaseLabel: "Week 6",
        description:
          "We audit Lighthouse scores, mobile responsiveness, JSON-LD structured data, canonical tags, SSL security headers, and zero-broken-link checks.",
        deliverables: [
          "Lighthouse performance & SEO pass",
          "Schema.org & sitemap verification",
          "Accessibility & mobile QA",
        ],
      },
      {
        step: "05",
        title: "Launch, Indexing & Continuous Optimization",
        phaseLabel: "Launch & Growth",
        description:
          "Live deployment on edge CDN or VPS, Google Search Console submission, heatmap tracking setup, and ongoing conversion tuning.",
        deliverables: [
          "Search Console & analytics verification",
          "Editorial training for your team",
          "Ongoing speed & security updates",
        ],
      },
    ],
    impactTitle: "Measurable Business Outcomes From a Modern Web Platform",
    impactPoints: [
      "Dramatically lower bounce rates with sub-second page transitions.",
      "Higher organic rankings from clean technical SEO and structured schema.",
      "Every inquiry automatically routed to your sales inbox and CRM.",
      "Easy content updates without needing a developer for every text or blog edit.",
    ],
    tools: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Framer Motion",
      "Sanity CMS",
      "Payload CMS",
      "WordPress",
      "WooCommerce",
      "Webflow",
      "Vercel",
      "Cloudflare",
    ],
    faqs: [
      {
        q: "Can you redesign our slow existing website without losing our Google rankings?",
        a: "Yes. We audit all existing URLs, preserve high-performing slugs, configure proper 301 redirects for changed routes, and upgrade structured data and Core Web Vitals.",
      },
      {
        q: "Will our team be able to publish blogs and update pages ourselves?",
        a: "Yes. We set up an intuitive CMS (such as Sanity, Payload, or WordPress) tailored to your content types so non-technical staff can publish safely.",
      },
      {
        q: "Do you handle hosting, domains, SSL, and analytics setup?",
        a: "Yes. We configure production deployment, SSL/TLS, Cloudflare security, Google Search Console, GA4, and Microsoft Clarity end-to-end.",
      },
      {
        q: "How long does a custom website build usually take?",
        a: "Most corporate sites launch in 3-6 weeks; larger multi-portal or custom e-commerce builds typically take 6-10 weeks.",
      },
    ],
  },
  {
    id: "mobile-apps",
    slug: "mobile-apps",
    number: "03",
    badge: "iOS & Android",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    summary:
      "Cross-platform and native iOS and Android apps built with React Native or Flutter, complete with offline sync, push alerts, and App Store release.",
    idealFor: "Consumer startups, field-service teams, delivery/booking platforms, and companion enterprise apps.",
    overviewBullets: [
      "Single codebase for iOS & Android with native-grade 60fps UI",
      "Offline-first local storage, GPS, QR/barcode & push notifications",
      "End-to-end backend APIs, payments & App Store / Play Store publishing",
    ],
    icon: Smartphone,
    metaTitle: "Mobile App Development (iOS & Android) | NetBots",
    metaDescription:
      "Custom iOS and Android mobile app development using React Native and Flutter. Offline sync, real-time APIs, payment integrations, and App Store deployment.",
    heroSubtitle:
      "From customer-facing booking and e-commerce apps to field-operations tools for staff on the move, we design, engineer, and publish reliable iOS and Android applications backed by scalable cloud APIs.",
    highlights: [
      { label: "Platforms", value: "iOS & Android" },
      { label: "Frameworks", value: "React Native / Flutter" },
      { label: "Release", value: "Store Ready" },
    ],
    stackNote:
      "We select React Native or Flutter depending on your existing web stack, animation needs, and hardware integrations (camera, Bluetooth printers, GPS, biometrics).",
    capabilitiesTitle: "Mobile Experiences Built for Everyday Reliability",
    capabilitiesSubtitle:
      "Fast startup times, intuitive gestures, and dependable offline handling even on weak mobile networks.",
    capabilities: [
      {
        title: "Customer Booking, Marketplace & SaaS Apps",
        description:
          "Clean consumer mobile experiences with OTP/social authentication, live order or booking tracking, in-app payments, and instant push notifications.",
      },
      {
        title: "Field Operations, POS & Staff Companion Apps",
        description:
          "Offline-first apps for drivers, inspectors, sales reps, and hotel/clinic staff that cache locally and sync automatically once connectivity returns.",
      },
      {
        title: "Real-Time APIs, GPS & Hardware Integrations",
        description:
          "Integrate live maps, QR/barcode scanning, thermal Bluetooth receipt printing, biometric login, and WebSocket live updates.",
      },
      {
        title: "App Store & Google Play Store Deployment",
        description:
          "We handle signing certificates, store compliance reviews, crash telemetry via Sentry, and over-the-air updates so releases stay smooth.",
      },
    ],
    processTitle: "How We Build & Ship Mobile Apps",
    processSubtitle:
      "From clickable mobile prototypes to TestFlight/Play Console beta testing and store approval.",
    process: [
      {
        step: "01",
        title: "Mobile User Flows & Offline Architecture",
        phaseLabel: "Week 1",
        description:
          "Define core mobile journeys, device permissions (camera, GPS, notifications), offline caching rules, and backend API requirements.",
        deliverables: [
          "Mobile screen flow & specs",
          "Offline sync & push plan",
          "Backend API contract",
        ],
      },
      {
        step: "02",
        title: "iOS & Android UI/UX Prototyping",
        phaseLabel: "Week 2",
        description:
          "Design thumb-friendly navigation, platform-respectful gestures, and interactive Figma mobile prototypes tested on real phones.",
        deliverables: [
          "Mobile Figma design kit",
          "Clickable phone prototype",
          "Dark/light & responsive states",
        ],
      },
      {
        step: "03",
        title: "App Engineering & Backend Integration",
        phaseLabel: "Weeks 3-7",
        description:
          "Build the mobile app in React Native or Flutter alongside secure REST/GraphQL APIs, authentication, payments, and push notification services.",
        deliverables: [
          "iOS & Android beta builds",
          "Auth, payments & notification wiring",
          "Local storage & background sync",
        ],
      },
      {
        step: "04",
        title: "Real-Device QA & Performance Tuning",
        phaseLabel: "Week 8",
        description:
          "Test across multiple iOS and Android screen sizes, verify 60fps scroll performance, check battery/network resilience, and run automated E2E checks.",
        deliverables: [
          "Multi-device compatibility pass",
          "Crash & memory profiling",
          "TestFlight & Internal Track beta",
        ],
      },
      {
        step: "05",
        title: "Store Submission, Monitoring & Updates",
        phaseLabel: "Launch & Scale",
        description:
          "Manage Apple App Store and Google Play submissions, set up Sentry crash analytics, and roll out rapid feature updates.",
        deliverables: [
          "App Store & Play Store live release",
          "Crash & analytics dashboards",
          "Post-launch OS compatibility SLA",
        ],
      },
    ],
    impactTitle: "Why Companies Build Mobile Apps With NetBots",
    impactPoints: [
      "Save 40%+ compared to maintaining two separate native iOS and Android teams.",
      "One shared engineering team builds both your mobile app and its backend/admin portal.",
      "Works reliably in low-connectivity regions thanks to smart local caching.",
      "Full source code, signing keys, and store account ownership.",
    ],
    tools: [
      "React Native",
      "Flutter",
      "TypeScript",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Sentry",
      "Figma",
    ],
    faqs: [
      {
        q: "Should we choose React Native or Flutter?",
        a: "If you already have a React/Next.js web platform, React Native lets us share TypeScript types and business logic. If you want highly custom graphics or standalone mobile speed, Flutter is an excellent choice. We recommend the best fit during discovery.",
      },
      {
        q: "Do you handle publishing to the Apple App Store and Google Play Store?",
        a: "Yes. We prepare store assets, privacy disclosures, build signatures, and guide the submission through review approval.",
      },
      {
        q: "Can the app connect to our existing website or ERP database?",
        a: "Yes. We build secure APIs so your mobile app, web portal, and internal dashboards stay synchronized in real time.",
      },
    ],
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    number: "04",
    badge: "New + Legacy Systems",
    title: "AI Automation",
    shortTitle: "AI Automation",
    summary:
      "Build brand-new autonomous AI systems or modernize outdated existing software so repetitive operations run automatically 24/7.",
    idealFor: "Companies bogged down by manual data entry, disconnected legacy software, or slow internal workflows.",
    overviewBullets: [
      "Brand-new end-to-end automated AI systems built from scratch",
      "Modernize old/existing software with AI, APIs & smart dashboards",
      "Private local-first LLMs & RAG so company data stays secure",
    ],
    icon: Bot,
    metaTitle: "AI Automation & System Modernization | NetBots",
    metaDescription:
      "Automate operations with new autonomous AI systems or modernize existing legacy software using RAG, n8n workflows, local-first LLMs, and smart API bridges.",
    heroSubtitle:
      "Whether you are starting fresh with a completely automated system or upgrading an old existing software stack, we engineer practical AI pipelines, document automation, and API bridges that eliminate manual work 24/7.",
    highlights: [
      { label: "Coverage", value: "New + Legacy Systems" },
      { label: "Data Privacy", value: "Local-First Option" },
      { label: "Operations", value: "24/7 Autonomous" },
    ],
    capabilitiesTitle: "Two Ways We Transform Operations With AI",
    capabilitiesSubtitle:
      "Practical engineering rather than AI hype. We deploy measurable automations that plug directly into your databases, CRMs, and daily tools.",
    capabilities: [
      {
        title: "Brand-New Autonomous AI Systems",
        description:
          "Design and launch complete automated systems from scratch: document and invoice extraction, automated scheduling, intelligent data routing, and daily executive reporting.",
      },
      {
        title: "Legacy & Existing System Modernization",
        description:
          "Have an older ERP, desktop app, or manual spreadsheet workflow? We modernize it with REST/webhook bridges, AI search, automated data syncs, and modern web dashboards without disrupting daily work.",
      },
      {
        title: "Private RAG Knowledge Bases & Local-First Models",
        description:
          "Deploy Ollama and private vector search (pgvector) on your own servers so clinical, financial, or proprietary company documents never leave your controlled perimeter.",
      },
      {
        title: "Multi-Step Workflow Orchestration (n8n, MCP & Agents)",
        description:
          "Connect WhatsApp, email, Slack, CRM, and databases into deterministic, auditable workflows with human-in-the-loop approval gates for sensitive actions.",
      },
    ],
    processTitle: "How We Automate & Modernize Your Systems",
    processSubtitle:
      "Controlled, observable AI engineering with strict guardrails, accuracy benchmarks, and fallback safety.",
    process: [
      {
        step: "01",
        title: "Process & Legacy System Audit",
        phaseLabel: "Week 1",
        description:
          "We identify high-cost repetitive bottlenecks (data entry, triage, reporting, reconciliation) and inspect your existing databases and APIs to see what can be modernized cleanly.",
        deliverables: [
          "ROI & automation opportunity map",
          "Legacy system integration assessment",
          "Privacy & compliance boundary plan",
        ],
      },
      {
        step: "02",
        title: "Agent Architecture & Guardrail Design",
        phaseLabel: "Week 2",
        description:
          "We design the exact prompt and tool architecture, choose between frontier APIs or local-first Ollama models, define RAG chunking, and set strict validation rules.",
        deliverables: [
          "Workflow & tool-calling blueprint",
          "Model & cost-per-run selection",
          "Human-approval & fallback rules",
        ],
      },
      {
        step: "03",
        title: "Pipeline Build & System Integration",
        phaseLabel: "Weeks 3-6",
        description:
          "We build the APIs, vector indexes, n8n/MCP/Python orchestrators, and modern UI dashboards, connecting seamlessly to your existing ERP, CRM, WhatsApp, or email.",
        deliverables: [
          "Live AI workflows & API bridges",
          "Indexed private knowledge base",
          "Monitoring & audit trail dashboard",
        ],
      },
      {
        step: "04",
        title: "Accuracy Evaluation & Edge-Case Testing",
        phaseLabel: "Week 6-7",
        description:
          "We benchmark outputs against real historical cases to prevent hallucinations, tune retrieval precision, and verify rate limits and error recovery.",
        deliverables: [
          "Real-data accuracy scorecard",
          "Prompt-injection & access checks",
          "Fail-safe retry & alerting rules",
        ],
      },
      {
        step: "05",
        title: "Controlled Rollout & Continuous Tuning",
        phaseLabel: "Launch & Scale",
        description:
          "Deploy in human-reviewed mode first, then graduate to full autonomous execution with live cost and latency dashboards and team training.",
        deliverables: [
          "Phased production rollout",
          "Usage & cost telemetry",
          "Ongoing prompt & model updates",
        ],
      },
    ],
    impactTitle: "Real Operational Leverage Without Adding Headcount",
    impactPoints: [
      "Turn hours of manual data entry, triage, and reporting into seconds.",
      "Modernize older software incrementally without risky rip-and-replace downtime.",
      "Keep confidential financial, medical, and client data inside private infrastructure.",
      "Every automated decision is logged, verifiable, and overrideable by your team.",
    ],
    tools: [
      "Claude / OpenAI",
      "Ollama",
      "LangGraph",
      "n8n Workflows",
      "Python",
      "FastAPI",
      "PyTorch",
      "Hugging Face",
      "PostgreSQL",
      "Redis",
      "OpenCV",
      "Docker",
    ],
    faqs: [
      {
        q: "Can you automate our existing software without rebuilding everything from scratch?",
        a: "Yes. We frequently wrap existing databases, ERPs, or manual workflows with modern APIs, automated n8n/Python pipelines, and AI assistants so you get modern automation with minimal disruption.",
      },
      {
        q: "Is our company data used to train public AI models?",
        a: "Never. We use enterprise zero-retention API configurations or deploy completely local-first models (like Ollama) on your own servers so data never leaves your environment.",
      },
      {
        q: "How do you prevent AI agents from making costly mistakes?",
        a: "We enforce strict schema validation, deterministic business rules, confidence thresholds, and human-in-the-loop approval steps for financial or customer-critical actions.",
      },
    ],
  },
  {
    id: "ai-chatbots",
    slug: "ai-chatbots",
    number: "05",
    badge: "WhatsApp, Web & CRM",
    title: "AI Bots & Chatbots",
    shortTitle: "AI Bots & Chatbots",
    summary:
      "Intelligent WhatsApp, website, and internal AI bots that answer customer questions accurately, qualify leads, book appointments, and sync with your CRM.",
    idealFor: "Sales teams, clinics, hotels, e-commerce stores, and support desks handling high inquiry volumes.",
    overviewBullets: [
      "24/7 WhatsApp Business, Website & Instagram/Messenger AI bots",
      "Trained on your exact catalog, pricing, SOPs & live inventory",
      "Direct appointment booking, lead capture & CRM/human handoff",
    ],
    icon: MessageSquareCode,
    metaTitle: "AI Bots & Custom Chatbot Development | NetBots",
    metaDescription:
      "Custom AI chatbots and WhatsApp Business bots built for customer support, lead qualification, booking automation, and CRM integration.",
    heroSubtitle:
      "Stop losing leads to slow replies or repetitive FAQ tickets. We build custom AI bots and chatbots for WhatsApp, your website, and internal teams that understand your business data, qualify prospects, book meetings, and hand off seamlessly to humans.",
    highlights: [
      { label: "Channels", value: "WhatsApp + Web" },
      { label: "Response Time", value: "< 2 Seconds" },
      { label: "Handoff", value: "Live CRM Sync" },
    ],
    capabilitiesTitle: "Smart Bots Built Around Real Business Actions",
    capabilitiesSubtitle:
      "More than scripted decision trees: context-aware AI bots grounded in your verified documents and live database APIs.",
    capabilities: [
      {
        title: "WhatsApp Business AI Sales & Support Bots",
        description:
          "Respond instantly in English or Roman Urdu/multilingual text, share brochures or catalogs, answer FAQs, and qualify buyer intent directly on WhatsApp.",
      },
      {
        title: "Website Lead Qualification & Booking Assistants",
        description:
          "Embed an intelligent assistant on your site that captures requirements, checks live calendar or room/clinic availability, and books confirmed appointments.",
      },
      {
        title: "CRM, Order Status & Database Tool-Calling",
        description:
          "Bots connect safely via APIs to check order tracking, pull invoice statuses, update CRM records, and alert sales reps on Slack or WhatsApp.",
      },
      {
        title: "Internal Company & Staff Copilot Bots",
        description:
          "Private Slack, Teams, or web bots that let employees query company SOPs, HR policies, product manuals, and sales playbooks in seconds.",
      },
    ],
    processTitle: "How We Build Reliable AI Chatbots",
    processSubtitle:
      "Grounded retrieval, strict topic guardrails, and smooth human escalation so your brand voice stays consistent.",
    process: [
      {
        step: "01",
        title: "Conversation Goals & Knowledge Gathering",
        phaseLabel: "Week 1",
        description:
          "Collect your FAQs, product/service docs, tone-of-voice rules, lead-qualification questions, and escalation triggers.",
        deliverables: [
          "Conversation flow & persona spec",
          "Curated knowledge base",
          "Escalation & human-handoff rules",
        ],
      },
      {
        step: "02",
        title: "RAG Grounding & API Tool Design",
        phaseLabel: "Week 1-2",
        description:
          "Index your verified knowledge base and wire safe read/write tools (CRM lead creation, booking lookup, order check) with strict schema limits.",
        deliverables: [
          "Grounded vector knowledge index",
          "CRM & calendar API connectors",
          "Anti-hallucination prompt guardrails",
        ],
      },
      {
        step: "03",
        title: "Channel Integration (WhatsApp, Web, Social)",
        phaseLabel: "Weeks 2-3",
        description:
          "Connect the bot to WhatsApp Business Cloud API, your website widget, or internal Slack/portal with session memory and conversation logging.",
        deliverables: [
          "Live WhatsApp / Web chat widget",
          "Conversation history & CRM sync",
          "Human agent takeover switch",
        ],
      },
      {
        step: "04",
        title: "Red-Team Testing & Tone Calibration",
        phaseLabel: "Week 3-4",
        description:
          "Test adversarial edge cases, off-topic prompts, multilingual queries, and handoff reliability before exposing to customers.",
        deliverables: [
          "Edge-case & guardrail QA report",
          "Latency & accuracy check",
          "Fallback response verification",
        ],
      },
      {
        step: "05",
        title: "Launch, Transcript Review & Improvement",
        phaseLabel: "Live Operations",
        description:
          "Monitor real conversation transcripts, uncover unanswered customer questions, and continuously sharpen conversion and resolution rates.",
        deliverables: [
          "Analytics & resolution dashboard",
          "Weekly FAQ gap updates",
          "Ongoing model & API maintenance",
        ],
      },
    ],
    impactTitle: "Turn Every Inquiry Into an Instant Conversation",
    impactPoints: [
      "Answer 100% of inbound WhatsApp and website inquiries in seconds, day or night.",
      "Capture and qualify leads automatically before passing warm prospects to sales.",
      "Eliminate up to 70% of repetitive tier-1 support questions.",
      "Full chat transcripts and lead tags saved directly in your CRM.",
    ],
    tools: [
      "Claude / OpenAI",
      "LangGraph",
      "n8n Workflows",
      "Python",
      "FastAPI",
      "Node.js",
      "Next.js 16",
      "PostgreSQL",
      "Redis",
      "Ollama",
    ],
    faqs: [
      {
        q: "Can the chatbot work directly on our official WhatsApp Business number?",
        a: "Yes. We integrate cleanly with the official WhatsApp Business Cloud API or verified providers so conversations remain compliant and reliable.",
      },
      {
        q: "What happens if a customer wants to talk to a real human?",
        a: "The bot detects frustration or explicit requests for a representative, pauses automated replies, and instantly alerts your human agent with the full conversation summary.",
      },
      {
        q: "Will the bot make up fake prices or policies?",
        a: "No. We restrict answers to your verified knowledge base and live APIs, instructing the bot to escalate rather than guess whenever data is missing.",
      },
    ],
  },
  {
    id: "marketing",
    slug: "marketing",
    number: "06",
    badge: "Organic + Paid Growth",
    title: "Digital Marketing & Lead Gen",
    shortTitle: "Marketing & Lead Gen",
    summary:
      "Full-funnel organic SEO/AEO and precision paid ad campaigns engineered to fill your sales pipeline and increase company revenue.",
    idealFor: "B2B companies, service firms, clinics, SaaS products, and local/global brands scaling revenue.",
    overviewBullets: [
      "Organic growth: Technical SEO, AEO/GEO & authority content",
      "Paid growth: Google Search Ads, Meta Ads & retargeting funnels",
      "CRO landing pages, lead scoring & sales pipeline conversion",
    ],
    icon: TrendingUp,
    metaTitle: "Digital Marketing, Lead Generation & Sales Growth | NetBots",
    metaDescription:
      "Grow company revenue with organic SEO/AEO, precision Google & Meta paid ads, conversion landing pages, and CRM sales pipeline automation by NetBots.",
    heroSubtitle:
      "Vanity clicks do not grow a business; qualified leads and closed sales do. We combine compounding organic search visibility with targeted paid ad campaigns, conversion-optimized landing pages, and CRM follow-up so every marketing dollar ties directly to revenue.",
    highlights: [
      { label: "Channels", value: "Organic + Paid" },
      { label: "Search Reach", value: "Google + AI Search" },
      { label: "North Star", value: "Qualified Sales" },
    ],
    capabilitiesTitle: "How We Drive Revenue Across Organic & Paid Channels",
    capabilitiesSubtitle:
      "Every channel works together as one measurable revenue engine, from first impression to booked sales call.",
    capabilities: [
      {
        title: "Organic Engine: Technical SEO & AEO/GEO",
        description:
          "We fix crawlability, build high-intent service and comparison pages, implement rich schema markup, and optimize content so your company ranks on Google and gets cited in ChatGPT, Gemini, and Perplexity.",
      },
      {
        title: "Paid Engine: High-Intent Google & Meta Campaigns",
        description:
          "Capture buyers actively searching for your solution on Google Search, pair with targeted Meta/LinkedIn demand generation and retargeting, and eliminate wasted ad spend with tight audience controls.",
      },
      {
        title: "Conversion Rate Optimization (CRO) & Landing Funnels",
        description:
          "We never send paid clicks to generic homepages. We build dedicated offer landing pages with clear proof, fast forms, heatmap tracking, and A/B tests to maximize visitor-to-lead conversion.",
      },
      {
        title: "Lead Capture, CRM Tracking & Sales Enablement",
        description:
          "Every lead is tagged with UTM source and campaign data, pushed immediately to your CRM and WhatsApp/email, and supported with automated follow-ups so sales reps close faster.",
      },
    ],
    processTitle: "How We Execute Growth: From Audit to Closed Sales",
    processSubtitle:
      "A data-backed, transparent revenue workflow where every campaign is tracked down to cost-per-qualified-lead and ROI.",
    process: [
      {
        step: "01",
        title: "Market, Competitor & Funnel Revenue Audit",
        phaseLabel: "Week 1",
        description:
          "We analyze your ideal customer profile, unit economics, competitor ads and organic rankings, and existing website conversion leaks to map where fastest ROI lies.",
        deliverables: [
          "ICP & buyer-intent keyword map",
          "Competitor ad & SEO gap audit",
          "Funnel leak & tracking diagnosis",
        ],
      },
      {
        step: "02",
        title: "Tracking Foundation & High-Converting Landing Pages",
        phaseLabel: "Week 2",
        description:
          "Before spending budget on ads, we set up GA4 conversion events, UTM attribution, Microsoft Clarity heatmaps, CRM webhooks, and dedicated offer landing pages.",
        deliverables: [
          "GA4, Search Console & UTM setup",
          "Dedicated CRO landing pages",
          "CRM & instant lead alert wiring",
        ],
      },
      {
        step: "03",
        title: "Launch Organic SEO/Content + Paid Ad Campaigns",
        phaseLabel: "Weeks 3-4",
        description:
          "Simultaneously launch high-intent Google Search and Meta retargeting campaigns for immediate pipeline while publishing technical SEO and AEO content pillars for compounding organic leads.",
        deliverables: [
          "Structured Google & Meta campaigns",
          "Technical SEO & schema rollout",
          "Authority landing & blog assets",
        ],
      },
      {
        step: "04",
        title: "Weekly Bid, Creative & Funnel Optimization",
        phaseLabel: "Ongoing",
        description:
          "We prune non-converting search terms, rotate ad creatives, analyze session recordings, and A/B test headlines and offers weekly to continuously lower Cost Per Qualified Lead.",
        deliverables: [
          "Weekly ad-spend & keyword pruning",
          "Landing page & creative A/B tests",
          "Lead quality feedback with sales",
        ],
      },
      {
        step: "05",
        title: "Sales Pipeline Attribution & Scale",
        phaseLabel: "Monthly Growth",
        description:
          "Clear executive reporting showing which organic pages and paid ads produced real sales calls and revenue, scaling budgets into winning channels.",
        deliverables: [
          "Channel-to-revenue ROI reports",
          "Retargeting & email nurture flows",
          "Scale plan for new regions & offers",
        ],
      },
    ],
    impactTitle: "Why Our Marketing Converts Better Than Traditional Agencies",
    impactPoints: [
      "We own both the engineering and the marketing, so landing pages and tracking are built right and fast.",
      "Zero vanity metrics: we optimize for qualified leads, booked demos, and closed sales.",
      "Balanced short-term paid acquisition plus long-term compounding organic SEO and AEO.",
      "Full transparency: you own your ad accounts, analytics, and CRM data.",
    ],
    tools: [
      "Google Analytics 4",
      "Google Search Console",
      "Google & Meta Ads",
      "Microsoft Clarity",
      "Technical SEO & Schema",
      "AEO / GEO Optimization",
      "Semrush / Ahrefs",
      "CRO & Funnel Testing",
      "Next.js 16",
    ],
    faqs: [
      {
        q: "Should we start with Organic SEO or Paid Ads?",
        a: "The best growth systems combine both: Paid Search and Meta generate qualified leads in weeks 1-4, while Technical SEO and AEO compound over 3-6 months to lower your blended customer acquisition cost.",
      },
      {
        q: "How do you make sure leads are high quality and not junk clicks?",
        a: "We target high-intent search queries, filter out broad or irrelevant keywords aggressively, use qualifying form questions, and sync lead-quality feedback directly from your sales team.",
      },
      {
        q: "Do we keep ownership of our Google Ads, Meta Business, and Analytics accounts?",
        a: "100%. Everything runs inside your own company ad and analytics accounts so you have full live visibility at all times.",
      },
      {
        q: "Can you also build the landing pages and CRM integrations?",
        a: "Yes. Because NetBots is an engineering and marketing agency combined, we design, code, optimize, and connect your landing pages directly to your CRM and WhatsApp alerts.",
      },
    ],
  },
  {
    id: "ui-ux",
    slug: "ui-ux",
    number: "07",
    badge: "Design Systems",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    summary:
      "Research-led user journeys, interactive Figma prototypes, and accessible design systems built for product clarity and conversion.",
    idealFor: "SaaS founders, product teams redesigning clunky software, and brands launching new digital products.",
    overviewBullets: [
      "User flows, wireframes & clickable Figma prototypes",
      "Reusable component libraries & design tokens",
      "WCAG 2.2 AA accessibility & conversion-focused UX",
    ],
    icon: Palette,
    metaTitle: "UI/UX Design & Product Strategy Services | NetBots",
    metaDescription:
      "Human-crafted UI/UX design, interactive Figma prototypes, design systems, and WCAG-accessible web and mobile interfaces engineered to boost retention and conversion.",
    heroSubtitle:
      "Great software fails if users find it confusing. Before writing production code, we map user journeys, test interactive prototypes, and establish clean design token systems so engineers build fast and users adopt effortlessly.",
    highlights: [
      { label: "Standard", value: "WCAG 2.2 AA" },
      { label: "Handoff", value: "Tokenized Figma" },
      { label: "Goal", value: "Zero Friction UX" },
    ],
    capabilitiesTitle: "Design Engineered for Real Product Teams",
    capabilitiesSubtitle:
      "Practical, accessible interfaces built to translate cleanly into production code.",
    capabilities: [
      {
        title: "UX Research & Information Architecture",
        description:
          "Audit drop-off points, simplify multi-step forms and dashboards, and structure navigation so users complete tasks in fewer clicks.",
      },
      {
        title: "Interactive Figma Prototypes",
        description:
          "Clickable desktop and mobile prototypes tested with stakeholders before engineering starts, preventing expensive mid-build rewrites.",
      },
      {
        title: "Scalable Design Systems & Tokens",
        description:
          "Consistent typography, spacing rhythm, color contrast tokens, and reusable component states synced with Tailwind CSS and Storybook.",
      },
      {
        title: "Micro-Interactions & Accessibility",
        description:
          "Purposeful Framer Motion transitions, keyboard navigation, focus states, and WCAG 2.2 AA contrast compliance across every view.",
      },
    ],
    processTitle: "How We Design Products & Interfaces",
    processSubtitle:
      "A collaborative design workflow bridging user empathy, business KPIs, and frontend engineering reality.",
    process: [
      {
        step: "01",
        title: "UX Audit & User Journey Mapping",
        phaseLabel: "Week 1",
        description:
          "Interview stakeholders, review analytics or heatmaps if redesigning, and map every primary user flow and edge state.",
        deliverables: [
          "User flow diagrams",
          "Friction & usability findings",
          "Screen inventory & priorities",
        ],
      },
      {
        step: "02",
        title: "Low-Fidelity Wireframes & Layout Architecture",
        phaseLabel: "Week 1-2",
        description:
          "Validate hierarchy, content density, and navigation structure rapidly before investing in visual polish.",
        deliverables: [
          "Core screen wireframes",
          "Responsive grid structure",
          "Content & CTA hierarchy",
        ],
      },
      {
        step: "03",
        title: "High-Fidelity Visual Design & Token System",
        phaseLabel: "Weeks 2-3",
        description:
          "Craft crisp visual interfaces, define typography, color, and elevation tokens, and design empty, loading, and error states.",
        deliverables: [
          "Figma component library",
          "Design tokens & style guide",
          "Desktop & mobile high-res screens",
        ],
      },
      {
        step: "04",
        title: "Interactive Prototype Validation",
        phaseLabel: "Week 3-4",
        description:
          "Walk real users and decision-makers through clickable prototypes to refine clarity before engineering handoff.",
        deliverables: [
          "Clickable Figma prototype",
          "Usability refinement pass",
          "WCAG contrast & focus audit",
        ],
      },
      {
        step: "05",
        title: "Developer Handoff & Design QA",
        phaseLabel: "Implementation",
        description:
          "Work side-by-side with frontend engineers during implementation and verify pixel accuracy, motion, and responsiveness.",
        deliverables: [
          "Annotated engineering specs",
          "Storybook / Tailwind alignment",
          "Pre-launch visual QA sign-off",
        ],
      },
    ],
    impactTitle: "Why Investing in UX Pays Back Immediately",
    impactPoints: [
      "Cut engineering rework by validating workflows in Figma before coding.",
      "Reduce customer support tickets and staff onboarding time.",
      "Increase form completion, demo requests, and trial-to-paid conversion.",
      "Consistent UI across web, mobile, and internal dashboards.",
    ],
    tools: [
      "Figma",
      "Framer Motion",
      "Tailwind CSS",
      "Shadcn UI",
      "Storybook",
      "Webflow",
      "Photoshop",
      "Illustrator",
      "Playwright",
    ],
    faqs: [
      {
        q: "Can you redesign just the UI/UX of our existing application?",
        a: "Yes. We regularly audit and redesign existing SaaS dashboards, enterprise portals, and websites while preserving underlying business logic.",
      },
      {
        q: "Do we get the full Figma source files and component library?",
        a: "Yes. You receive clean, well-organized Figma files with reusable components, variants, and developer-ready tokens.",
      },
      {
        q: "Can NetBots also implement the design in code?",
        a: "Yes. Our designers and frontend engineers work together under one roof so nothing gets lost between Figma and production.",
      },
    ],
  },
  {
    id: "devops",
    slug: "devops",
    number: "08",
    badge: "Cloud & Security",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    summary:
      "Containerized Docker and Kubernetes deployments, hardened Linux/Cloudflare security, automated CI/CD pipelines, and 24/7 monitoring.",
    idealFor: "Teams scaling production apps, migrating off unstable hosting, or hardening enterprise security.",
    overviewBullets: [
      "Docker & Kubernetes isolated production environments",
      "Zero-downtime GitHub Actions CI/CD & automated backups",
      "Cloudflare WAF, Nginx TLS hardening & Grafana monitoring",
    ],
    icon: ShieldCheck,
    metaTitle: "Cloud Infrastructure & DevOps Services | NetBots",
    metaDescription:
      "Docker containerization, Kubernetes, Nginx reverse proxies, Linux security hardening, Cloudflare WAF, and automated zero-downtime CI/CD pipelines by NetBots.",
    heroSubtitle:
      "Great software needs rock-solid infrastructure underneath it. We architect isolated containers, automated CI/CD release gates, hardened Linux servers, and real-time alerting so your platforms stay fast, secure, and resilient during traffic spikes.",
    highlights: [
      { label: "Deployments", value: "Zero-Downtime CI/CD" },
      { label: "Security", value: "WAF & TLS Hardened" },
      { label: "Telemetry", value: "24/7 Alerting" },
    ],
    capabilitiesTitle: "Production Infrastructure Built for Uptime",
    capabilitiesSubtitle:
      "Repeatable Infrastructure as Code and automated safeguards, never fragile manual server edits.",
    capabilities: [
      {
        title: "Docker & Kubernetes Containerization",
        description:
          "Eliminate environment drift with reproducible container builds, isolated service networks, and predictable horizontal scaling.",
      },
      {
        title: "Zero-Downtime CI/CD Pipelines",
        description:
          "Automated linting, type-checking, test suites, security scans, and atomic rollouts via GitHub Actions or GitLab CI.",
      },
      {
        title: "Edge WAF, Nginx & Linux Hardening",
        description:
          "Cloudflare DDoS/WAF protection, strict CSP and TLS headers, SSH key-only access, firewall isolation, and automated encrypted database backups.",
      },
      {
        title: "Observability, Logs & Error Tracking",
        description:
          "Prometheus metrics, Grafana dashboards, and Sentry error tracing so your team spots latency spikes or anomalies before customers notice.",
      },
    ],
    processTitle: "How We Harden & Automate Your Infrastructure",
    processSubtitle:
      "Security-first engineering from initial architecture audit to automated disaster recovery.",
    process: [
      {
        step: "01",
        title: "Infrastructure, Cost & Security Audit",
        phaseLabel: "Week 1",
        description:
          "Inspect current servers, DNS, SSL, cloud bills, backup habits, and single points of failure to build a prioritized hardening plan.",
        deliverables: [
          "Security & single-point-of-failure report",
          "Cloud cost optimization opportunities",
          "Target topology diagram",
        ],
      },
      {
        step: "02",
        title: "Containerization & Infrastructure as Code",
        phaseLabel: "Week 2",
        description:
          "Package services into lean Docker images and codify servers, networks, and secrets using Terraform and environment vaults.",
        deliverables: [
          "Production Dockerfiles & Compose/K8s",
          "Terraform / IaC definitions",
          "Secrets & env management setup",
        ],
      },
      {
        step: "03",
        title: "CI/CD Pipelines & Automated Gates",
        phaseLabel: "Week 3",
        description:
          "Configure automated build, test, staging preview, and zero-downtime production deployment pipelines with instant rollback.",
        deliverables: [
          "Automated CI/CD workflows",
          "Staging vs. production isolation",
          "One-click rollback capability",
        ],
      },
      {
        step: "04",
        title: "Edge Security, Backups & Failover Drills",
        phaseLabel: "Week 4",
        description:
          "Lock down firewalls, enable Cloudflare WAF, configure automated off-site database snapshots, and test a live restore.",
        deliverables: [
          "WAF, TLS & firewall hardening",
          "Encrypted automated DB backups",
          "Verified restore drill",
        ],
      },
      {
        step: "05",
        title: "Observability & Ongoing SRE Support",
        phaseLabel: "24/7 Operations",
        description:
          "Live uptime alerts, resource dashboards, error tracking, and scheduled OS and dependency security patching.",
        deliverables: [
          "Grafana & Sentry dashboards",
          "Uptime & latency alerts",
          "Runbooks & SLA maintenance",
        ],
      },
    ],
    impactTitle: "Sleep Easy Knowing Production Is Protected",
    impactPoints: [
      "Zero manual FTP uploads or risky live-server edits.",
      "Automated backups and tested recovery procedures prevent catastrophic data loss.",
      "Right-sized cloud and VPS hosting eliminates wasted monthly cloud spend.",
      "Fast, encrypted edge delivery across global regions.",
    ],
    tools: [
      "Docker",
      "Kubernetes",
      "Nginx",
      "Linux",
      "GitHub Actions",
      "Cloudflare",
      "AWS",
      "Google Cloud",
      "DigitalOcean",
      "Terraform",
      "Grafana",
      "Prometheus",
      "Sentry",
      "Ansible",
    ],
    faqs: [
      {
        q: "Can you migrate our app from shared hosting or unstable servers to Docker/cloud?",
        a: "Yes. We containerize your application, set up staging parity, migrate databases safely, and switch DNS with zero downtime.",
      },
      {
        q: "Do you support self-hosted / on-premise servers as well as AWS/GCP?",
        a: "Yes. We manage AWS, Google Cloud, Azure, DigitalOcean, Hetzner, and on-premise Linux servers depending on your data-sovereignty needs.",
      },
      {
        q: "How do you protect against downtime during deployments?",
        a: "We use health-checked rolling updates, automated pre-deploy test gates, and atomic rollbacks so broken builds never reach live users.",
      },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(
  servicesData.map((service) => [service.slug, service]),
) as Record<string, ServiceItem>;
