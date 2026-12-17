import { media } from "./media";

export type CaseStudy = {
  id: string;
  industry: string;
  client: string;
  title: string;
  summary: string;
  challenge: string;
  built: string;
  outcome: string;
  tags: string[];
  image: string;
  imageAlt: string;
};

export type PortfolioCategory =
  | "Hospitality & Tourism"
  | "Healthcare & Blockchain"
  | "Automotive Marketplaces"
  | "FinTech & Accounting"
  | "Custom E-Commerce"
  | "AI Bots & Automation"
  | "SEO, Marketing & Branding";

export type NicheOverview = {
  category: PortfolioCategory;
  projectCount: string;
  regions: string;
  headline: string;
  highlights: string[];
};

export type PortfolioProject = {
  id: string;
  category: PortfolioCategory;
  region: string;
  projectType: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  deliverables: string[];
  tech: string[];
};

export type AiBotVariant = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  stack: string[];
};

export const nicheOverviews: NicheOverview[] = [
  {
    category: "Hospitality & Tourism",
    projectCount: "16+ Projects",
    regions: "Pakistan & Global",
    headline: "Hotel Websites, Tour Booking Portals, HotelSync HMS & Direct-Booking Ads",
    highlights: [
      "HotelSync offline PMS deployed across multiple hotels & resorts",
      "Tour operator websites paired with booking & itinerary portals",
      "Meta/Google ads & social growth for hotels, cafes & restaurants",
    ],
  },
  {
    category: "Healthcare & Blockchain",
    projectCount: "6+ Projects",
    regions: "International, UK & Pakistan",
    headline: "Blockchain Health Records, UK Clinic Software, Synapse OS & Pharmacy POS",
    highlights: [
      "Blockchain-backed healthcare data integrity system (International)",
      "Custom healthcare management platform for a UK client",
      "Patient management & pharmacy control via Synapse OS",
    ],
  },
  {
    category: "Automotive Marketplaces",
    projectCount: "4+ Projects",
    regions: "Sweden, Norway & Europe",
    headline: "Multi-Dealer Vehicle Trading, Valuation & Car Marketplace Platforms",
    highlights: [
      "Automotive car marketplace built for a Sweden-based company",
      "Vehicle marketplace & dealer portal for a Norway-based client",
      "Auction, valuation, inspection & dealer inventory workflows",
    ],
  },
  {
    category: "FinTech & Accounting",
    projectCount: "5+ Projects",
    regions: "Norway & SME Markets",
    headline: "Custom Corporate Accounting Systems & Accounta Financial Intelligence",
    highlights: [
      "Custom accounting & compliance platform for a Norway client",
      "Accounta automated ledger & multi-currency cash-flow SaaS",
      "Invoice reconciliation, tax workflows & executive reporting",
    ],
  },
  {
    category: "Custom E-Commerce",
    projectCount: "8+ Projects",
    regions: "Pakistan, UK, EU & UAE",
    headline: "Custom-Coded Storefronts, Headless Checkout & Inventory-Synced Commerce",
    highlights: [
      "Bespoke Next.js & headless stores built for sub-second checkout",
      "Custom WooCommerce & multi-currency retail storefronts",
      "Automated stock sync, shipping rules & WhatsApp order alerts",
    ],
  },
  {
    category: "AI Bots & Automation",
    projectCount: "6+ Projects",
    regions: "Global Operations",
    headline: "Personal AI Assistants, WhatsApp CRM Bots & Operational Agents",
    highlights: [
      "Personal AI assistant for private SOPs, emails & daily briefings",
      "Automated 24/7 WhatsApp CRM qualification & booking bot",
      "Document/invoice OCR extraction & legacy system modernization",
    ],
  },
  {
    category: "SEO, Marketing & Branding",
    projectCount: "8+ Projects",
    regions: "Local & International",
    headline: "Technical SEO, AEO/GEO, Paid Acquisition, CRO & Corporate Brand Identity",
    highlights: [
      "Technical SEO & AI-search (AEO/GEO) ranking transformations",
      "High-ROAS Google Search & Meta ad funnels with CRM tracking",
      "Complete brand identity, UI/UX design systems & launch assets",
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "avicena-healthcare",
    industry: "Healthcare & Blockchain",
    client: "International, UK & Regional Healthcare Partners",
    title: "Blockchain medical records, UK clinic software & Synapse OS pharmacy EMR",
    summary:
      "Delivered a blockchain-backed healthcare system internationally, a custom healthcare management platform in the UK, and unified patient/pharmacy control with Synapse OS.",
    challenge:
      "Healthcare providers faced fragmented patient files, auditability gaps in sensitive medical records, prescription errors, and disconnected pharmacy billing.",
    built:
      "Engineered immutable blockchain-verified health record workflows, a custom UK clinic management platform, and Synapse OS for end-to-end patient management and pharmacy POS.",
    outcome:
      "Tamper-proof clinical audit trails, unified patient-to-pharmacy dispensing, and faster multi-department coordination.",
    tags: ["Healthcare", "Blockchain", "Next.js", "PostgreSQL", "Docker"],
    image: media.casePharma,
    imageAlt: "Healthcare specialist using an integrated clinical and pharmacy management terminal",
  },
  {
    id: "hotel-sync",
    industry: "Hospitality & Tourism",
    client: "Hotels, Resorts, Cafes & Tour Operators (16+ Deployments)",
    title: "HotelSync PMS, tour booking portals & direct-booking hospitality marketing",
    summary:
      "Our largest vertical: deployed HotelSync offline PMS across multiple hotels, built custom tour operator booking portals, and scaled direct bookings and restaurant sales via social and paid ads.",
    challenge:
      "Hotels struggled with double-bookings and unstable internet, tour operators tracked groups in scattered sheets, and venues paid high OTA commissions.",
    built:
      "Implemented HotelSync (0ms LAN sync, company block booking, fleet registry, WhatsApp reports), custom tour booking portals, and high-converting Meta/Google ad funnels.",
    outcome:
      "Zero double-bookings across deployed properties, centralized tour operations, and consistent growth in direct bookings and dining inquiries.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Google & Meta Ads", "Docker"],
    image: media.caseHotel,
    imageAlt: "Hospitality operations desk running unified room availability and booking portal software",
  },
  {
    id: "accounta",
    industry: "FinTech & Accounting",
    client: "Norway Corporate Client & Accounta Financial SaaS",
    title: "Custom European accounting systems & automated financial intelligence with Accounta",
    summary:
      "Built a dedicated corporate accounting platform for a Norway-based business alongside Accounta, our automated multi-currency reconciliation and reporting SaaS.",
    challenge:
      "Finance teams lost 40+ hours monthly to manual ledger reconciliation, multi-currency mismatches, and fragmented tax/invoice tracking.",
    built:
      "Architected a custom Norway-compliant accounting system plus Accounta with automated ledger matching, multi-currency reporting, and predictive cash-flow analytics.",
    outcome:
      "Dramatically shortened month-end close cycles and eliminated manual reconciliation errors across multi-currency ledgers.",
    tags: ["Node.js", "React", "TypeScript", "PostgreSQL", "MongoDB"],
    image: media.caseFinance,
    imageAlt: "Financial intelligence and corporate accounting dashboard on a laptop",
  },
];

export const aiBotVariants: AiBotVariant[] = [
  {
    id: "personal-ai-assistant",
    badge: "Variant 01 · Executive & Productivity",
    title: "Personal AI Assistant",
    subtitle: "Private daily operations copilot for founders, managers, and teams",
    description:
      "A private AI assistant connected to your internal documents, schedules, and tasks. Summarizes daily priorities, answers questions from company SOPs, drafts replies, and runs on local-first or zero-retention models.",
    capabilities: [
      "Private RAG search over company PDFs, SOPs, and notes",
      "Daily task briefings, email drafting, and meeting prep",
      "Optional local-first deployment via Ollama for full privacy",
    ],
    stack: ["Claude / OpenAI", "Ollama", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    id: "whatsapp-crm-bot",
    badge: "Variant 02 · Sales & Lead Capture",
    title: "Automated WhatsApp CRM Bot",
    subtitle: "24/7 WhatsApp Business sales qualifier connected directly to your CRM",
    description:
      "Engages inbound WhatsApp leads in under 2 seconds, answers service or product questions, qualifies budget and requirements, shares brochures, and automatically creates tagged CRM deals.",
    capabilities: [
      "Instant WhatsApp Business Cloud API automated conversations",
      "Structured lead qualification & automatic CRM webhook sync",
      "Seamless live handoff to human sales reps with full chat summary",
    ],
    stack: ["n8n Workflows", "Node.js", "Claude / OpenAI", "Redis", "PostgreSQL"],
  },
  {
    id: "support-booking-bot",
    badge: "Variant 03 · Customer Experience",
    title: "AI Support & Booking Bot",
    subtitle: "Web & social assistant for clinics, hotels, tour operators, and SaaS",
    description:
      "Trained strictly on your verified catalog, pricing rules, and live availability APIs. Resolves tier-1 customer questions, checks room or appointment slots, and books confirmed reservations.",
    capabilities: [
      "Strict knowledge-base grounding to prevent hallucinated answers",
      "Live calendar, room, or clinic appointment slot lookup",
      "Multilingual support across English and Roman Urdu queries",
    ],
    stack: ["LangGraph", "Next.js", "TypeScript", "FastAPI", "Supabase"],
  },
  {
    id: "ops-reporting-agent",
    badge: "Variant 04 · Back-Office Automation",
    title: "Document & Reporting AI Agent",
    subtitle: "Automated invoice extraction, ERP sync & daily WhatsApp owner alerts",
    description:
      "Reads unstructured invoices, receipts, and dispatch logs, validates totals against business rules, updates accounting/ERP tables, and sends clean daily summary reports to leadership on WhatsApp.",
    capabilities: [
      "OCR & structured data extraction from PDFs and scanned bills",
      "Automated anomaly checks and ERP/accounting reconciliation",
      "Scheduled daily shift closing and revenue alerts via WhatsApp",
    ],
    stack: ["Python", "OpenCV", "n8n Workflows", "Docker", "PostgreSQL"],
  },
];

export const portfolioProjects: PortfolioProject[] = [
  // 1. HOSPITALITY & TOURISM
  {
    id: "hosp-hotelsync-rollout",
    category: "Hospitality & Tourism",
    region: "Multi-Property Hospitality Rollout",
    projectType: "Hotel Management System (HMS / PMS)",
    title: "HotelSync Offline-First HMS Implemented Across Multiple Hotels & Resorts",
    summary:
      "Deployed our proprietary desktop Property Management System across multiple regional hotels and resorts to unify front desk, company block bookings, fleet management, POS, and WhatsApp owner reporting.",
    challenge:
      "Properties in mountain and remote regions faced frequent internet drops, double-booked rooms across reception shifts, and zero real-time visibility for hotel owners.",
    solution:
      "Implemented HotelSync with 0ms LAN multi-terminal sync, 4-step check-in, corporate block booking, vehicle fleet registry, restaurant POS, and automated daily WhatsApp closing reports.",
    impact:
      "Eliminated double-bookings across participating properties, cut guest check-in time under 30 seconds, and gave owners instant daily revenue visibility.",
    deliverables: [
      "Offline-first Windows desktop PMS & LAN database sync",
      "Company block booking & configurable policy engine",
      "Vehicle registry & fleet trip billing",
      "Restaurant POS & automated WhatsApp owner reports",
    ],
    tech: ["TypeScript", "Electron", "Node.js", "SQLite", "PostgreSQL"],
  },
  {
    id: "hosp-tour-portals",
    category: "Hospitality & Tourism",
    region: "Adventure & Inbound Tourism",
    projectType: "Websites + Booking & Operations Web Portals",
    title: "Tour Operator Websites & Custom Booking Management Portals (6+ Operators)",
    summary:
      "Built custom tourism websites paired with dedicated back-office web portals for trekking, expedition, and travel agencies to showcase itineraries and manage bookings centrally.",
    challenge:
      "Tour operators were managing high-ticket group departures, custom itineraries, and international traveler inquiries across disconnected WhatsApp chats and spreadsheets.",
    solution:
      "Engineered SEO-first destination websites connected to custom admin portals for package/itinerary management, quote requests, departure tracking, and inquiry workflows.",
    impact:
      "Stronger international trust, higher organic search rankings for trekking routes, and centralized booking coordination.",
    deliverables: [
      "Custom responsive tour & expedition showcase websites",
      "Itinerary, pricing & departure management web portal",
      "Automated inquiry capture & lead notification routing",
      "Technical SEO for international travel keywords",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Sanity CMS"],
  },
  {
    id: "hosp-hotel-websites-ads",
    category: "Hospitality & Tourism",
    region: "Hotels, Resorts, Cafes & Dining",
    projectType: "Websites, Social Media & Paid Ad Campaigns",
    title: "Direct-Booking Websites, Social Growth & Paid Ads for Hotels & Restaurants (8+ Venues)",
    summary:
      "Delivered custom hospitality websites, social media management, content production, and Meta/Google paid ad campaigns for luxury hotels, resorts, specialty cafes, and fine-dining restaurants.",
    challenge:
      "Venues relied heavily on third-party booking aggregators and struggled to turn seasonal tourist traffic and local diners into direct reservations and orders.",
    solution:
      "Built direct-booking websites and landing funnels paired with reels, visual campaigns, geo-targeted Meta & Google Ads, and local search optimization.",
    impact:
      "Increased direct commission-free room inquiries, boosted restaurant table bookings, and grew consistent seasonal footfall.",
    deliverables: [
      "Custom hotel & restaurant websites with direct inquiry flows",
      "Full-funnel Meta & Google Ads for tourists and local diners",
      "Social media content calendars & promotional creatives",
      "Google Business Profile & local SEO optimization",
    ],
    tech: ["Next.js", "Google & Meta Ads", "Google Analytics 4", "Figma", "Canva"],
  },

  // 2. HEALTHCARE & BLOCKCHAIN
  {
    id: "hc-blockchain-system",
    category: "Healthcare & Blockchain",
    region: "International Healthcare Client",
    projectType: "Blockchain Healthcare Architecture",
    title: "Blockchain-Backed Healthcare Records & Verification System",
    summary:
      "Engineered a decentralized, tamper-evident healthcare data management and verification system on blockchain for an international healthcare organization.",
    challenge:
      "Medical records exchanged across clinics and labs lacked cryptographic auditability, creating compliance risks and verification delays.",
    solution:
      "Implemented blockchain-anchored record hashing, role-based access permissions, immutable audit trails, and modern web dashboards for clinical verification.",
    impact:
      "Delivered verifiable data integrity, transparent patient-consent audit logs, and fast cross-provider record authentication.",
    deliverables: [
      "Smart-contract / ledger verification architecture",
      "Tamper-evident medical record audit trail",
      "Role-based clinical access & verification portal",
      "Encrypted off-chain storage with on-chain proofs",
    ],
    tech: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "Linux"],
  },
  {
    id: "hc-uk-management",
    category: "Healthcare & Blockchain",
    region: "United Kingdom Client",
    projectType: "Custom Healthcare Management System",
    title: "Custom Clinic & Patient Management System for a UK Healthcare Provider",
    summary:
      "Built a tailored web-based healthcare management platform for a UK client covering patient onboarding, appointment scheduling, clinical notes, and administrative reporting.",
    challenge:
      "The UK provider needed a custom workflow aligned with their exact clinical intake rules and privacy standards rather than an inflexible off-the-shelf SaaS.",
    solution:
      "Architected a secure role-based portal with digital patient profiles, structured consultation forms, automated appointment reminders, and exportable operational reports.",
    impact:
      "Streamlined patient administration, reduced scheduling conflicts, and gave leadership full ownership of their software and data.",
    deliverables: [
      "Custom patient intake & scheduling portal",
      "Role-based clinical & admin permissions",
      "Automated appointment reminders & reporting",
      "Hardened cloud deployment with encrypted backups",
    ],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Cloudflare"],
  },
  {
    id: "hc-synapse-patient-pharmacy",
    category: "Healthcare & Blockchain",
    region: "Medical Centers & Pharmacies",
    projectType: "Synapse OS & Patient Management ERP",
    title: "Patient Management, Clinical EMR & Pharmacy Control System (Synapse OS)",
    summary:
      "Deployed unified patient management and pharmacy POS systems for medical clinics and pharmacies to coordinate patient visits, prescriptions, and medicine inventory.",
    challenge:
      "Paper registers and separate pharmacy counters caused slow patient check-ins, prescription re-entry errors, and unnoticed medicine expiry losses.",
    solution:
      "Delivered integrated patient registration, visit history, e-prescriptions, pharmacy POS, batch/expiry alerts, and 19-role RBAC permissions.",
    impact:
      "Unified clinical-to-pharmacy operations, eliminated manual prescription re-typing, and improved daily stock and revenue accuracy.",
    deliverables: [
      "Patient registration & longitudinal EMR history",
      "Doctor-to-pharmacy prescription & dispensing POS",
      "Batch, expiry & supplier reorder tracking",
      "Multi-role RBAC security & audit logs",
    ],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Docker"],
  },

  // 3. AUTOMOTIVE MARKETPLACES
  {
    id: "mkt-sweden-auto",
    category: "Automotive Marketplaces",
    region: "Sweden-Based Company",
    projectType: "Automotive Car Marketplace Platform",
    title: "Digital Automotive & Vehicle Trading Marketplace for a Swedish Company",
    summary:
      "Architected and built a scalable automotive marketplace platform for a Sweden-based company enabling buyers, sellers, and dealers to list, value, and trade vehicles online.",
    challenge:
      "Needed a fast, trust-focused European car marketplace supporting structured vehicle specs, dealer inventory management, valuation workflows, and multi-criteria filtering.",
    solution:
      "Engineered a custom marketplace with fast search and faceted filtering (make, model, year, fuel, mileage), dealer dashboards, valuation workflows, and mobile-responsive listing pages.",
    impact:
      "Enabled streamlined online vehicle discovery, transparent buyer-dealer inquiries, and scalable multi-dealer inventory onboarding.",
    deliverables: [
      "Buyer marketplace with faceted vehicle search & filtering",
      "Dealer & seller listing management portal",
      "Structured vehicle specification & valuation flows",
      "SEO-friendly vehicle detail pages & lead routing",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "mkt-norway-auto",
    category: "Automotive Marketplaces",
    region: "Norway-Based Company",
    projectType: "Vehicle Marketplace & Dealer Portal",
    title: "Custom Car & Mobility Marketplace Platform for a Norway Client",
    summary:
      "Built a modern automotive marketplace tailored for the Norwegian market, supporting EV/hybrid vehicle specs, dealer listings, inspection details, and direct buyer inquiries.",
    challenge:
      "Norwegian vehicle buyers expect granular EV/range specifications, transparent inspection history, and instant mobile performance.",
    solution:
      "Delivered a localized marketplace platform with rich EV/vehicle metadata schemas, fast image galleries, dealer admin tools, and automated buyer inquiry alerts.",
    impact:
      "Provided a clean, high-trust digital trading platform tailored specifically to Nordic automotive buyer expectations.",
    deliverables: [
      "Localized vehicle & EV specification schema",
      "High-speed media gallery & comparison views",
      "Dealer onboarding & inventory dashboard",
      "Automated buyer-to-dealer inquiry pipeline",
    ],
    tech: ["React", "Next.js", "TypeScript", "PostgreSQL", "Cloudflare"],
  },
  {
    id: "mkt-regional-vertical",
    category: "Automotive Marketplaces",
    region: "Europe & Regional",
    projectType: "Niche Multi-Vendor Marketplaces",
    title: "Specialized Multi-Vendor & Automotive Classified Marketplaces (2+ Platforms)",
    summary:
      "Built additional niche automotive and B2B marketplace portals with verified vendor onboarding, real-time listing moderation, and search-indexed category architecture.",
    challenge:
      "Off-the-shelf directory plugins broke under custom vehicle/vendor attributes and produced slow page loads.",
    solution:
      "Engineered custom database schemas, admin moderation queues, and server-rendered listing pages built for speed and organic SEO.",
    impact:
      "Clean, scalable marketplace foundations without bloated third-party plugin bottlenecks.",
    deliverables: [
      "Custom vendor & listing approval workflows",
      "Search-indexed category & filter architecture",
      "Admin analytics & moderation dashboard",
    ],
    tech: ["Next.js", "Node.js", "MongoDB", "Elasticsearch", "Docker"],
  },

  // 4. FINTECH & ACCOUNTING
  {
    id: "fin-norway-accounting",
    category: "FinTech & Accounting",
    region: "Norway-Based Business",
    projectType: "Custom Accounting & Financial System",
    title: "Tailored Corporate Accounting & Financial Management System for Norway",
    summary:
      "Designed and built a custom corporate accounting platform for a Norwegian client covering invoicing, expense ledgers, multi-account reconciliation, and compliance-ready financial reports.",
    challenge:
      "Generic accounting suites lacked the client's exact project-costing structure, multi-entity reporting rules, and automated invoice reconciliation.",
    solution:
      "Engineered a clean, auditable accounting system with automated ledger entries, invoice generation, VAT/tax summaries, and role-based finance permissions.",
    impact:
      "Replaced manual spreadsheet reconciliation with real-time financial visibility and faster monthly reporting.",
    deliverables: [
      "General ledger, invoicing & expense tracking",
      "Automated bank & statement reconciliation workflows",
      "Tax & executive financial statement exports",
      "Audit logs & role-based finance controls",
    ],
    tech: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Prisma ORM"],
  },
  {
    id: "fin-accounta-saas",
    category: "FinTech & Accounting",
    region: "SMEs & Multi-Branch Finance",
    projectType: "Accounta Financial Intelligence Platform",
    title: "Accounta: Automated Financial Reconciliation & Cash-Flow Intelligence",
    summary:
      "Built NetBots' proprietary financial intelligence platform automating multi-currency reconciliation, vendor ledgers, Profit & Loss statements, and cash-flow forecasting.",
    challenge:
      "Finance teams spent 40+ hours per month matching transactions manually across currencies and disconnected spreadsheets.",
    solution:
      "Developed Accounta with automated matching rules, multi-currency conversion, tax compliance modules, and live executive dashboards.",
    impact:
      "Cut month-end close cycles dramatically and eliminated manual reconciliation errors.",
    deliverables: [
      "Multi-currency ledger & automated reconciliation",
      "Profit & Loss, Trial Balance & vendor ledgers",
      "Predictive cash-flow & expense analytics",
    ],
    tech: ["React", "Node.js", "MongoDB", "PostgreSQL", "Docker"],
  },

  // 5. CUSTOM E-COMMERCE
  {
    id: "ecom-custom-stores",
    category: "Custom E-Commerce",
    region: "Retail, Lifestyle & Specialty Brands",
    projectType: "Custom Headless & Full-Stack E-Commerce (8+ Stores)",
    title: "Bespoke High-Speed E-Commerce Stores Built Around Conversion & Brand Identity",
    summary:
      "Engineered custom e-commerce storefronts for regional and international brands spanning specialty food/organic goods, fashion, tech accessories, and B2B wholesale portals.",
    challenge:
      "Generic templates suffered from slow mobile checkout, rigid discount/bundle rules, and poor search visibility.",
    solution:
      "Built custom Next.js headless storefronts and tailored WooCommerce platforms with fast cart drawers, custom shipping/COD/card logic, WhatsApp order alerts, and technical SEO.",
    impact:
      "Sub-second product browsing, smoother mobile checkout completion, and clean inventory management.",
    deliverables: [
      "Custom storefront UI/UX & lightning-fast product filtering",
      "Cart, promo rules, COD & online payment gateway integration",
      "Automated WhatsApp & email order confirmations",
      "Product Schema markup & e-commerce SEO setup",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "WooCommerce", "Stripe / Local Gateways"],
  },

  // 6. AI BOTS & AUTOMATION
  {
    id: "ai-bot-suite",
    category: "AI Bots & Automation",
    region: "Global B2B & Service Deployments",
    projectType: "4 Production AI Bot & Agent Variants",
    title: "Personal AI Assistants, Automated WhatsApp CRM Bots & Reporting Agents",
    summary:
      "Designed and deployed four specialized AI bot variants across client organizations: Personal AI Assistants, WhatsApp CRM Sales Bots, Support & Booking Chatbots, and Document/Reporting Agents.",
    challenge:
      "Companies lost inquiries to slow manual replies and wasted hours extracting invoice data and searching internal SOP documents.",
    solution:
      "Built grounded RAG pipelines, WhatsApp Cloud API integrations, CRM webhooks, and optional local-first Ollama deployments with strict human-handoff guardrails.",
    impact:
      "Sub-2-second customer replies 24/7, automated CRM lead logging, and hours of daily back-office labor saved.",
    deliverables: [
      "Personal AI Assistant (private SOPs, email & task briefings)",
      "Automated WhatsApp CRM Bot (lead qualification & CRM sync)",
      "Website & Booking Support AI Bot (live availability lookup)",
      "Invoice OCR & Daily WhatsApp Owner Reporting Agent",
    ],
    tech: ["Claude / OpenAI", "Ollama", "LangGraph", "n8n Workflows", "Python", "FastAPI"],
  },

  // 7. SEO, MARKETING & BRANDING
  {
    id: "mkt-seo-aeo-growth",
    category: "SEO, Marketing & Branding",
    region: "B2B Tech, Hospitality & E-Commerce",
    projectType: "Technical SEO, AEO/GEO & Paid Acquisition",
    title: "Organic Search Dominance, AI-Search (AEO/GEO) & High-ROAS Paid Funnels",
    summary:
      "Transformed organic visibility and paid lead flow for service firms, SaaS products, and retail brands using technical SEO, schema engineering, Google/Meta Ads, and CRO.",
    challenge:
      "Clients were publishing content or running ads without proper attribution, schema markup, or conversion-focused landing pages.",
    solution:
      "Rebuilt technical SEO foundations, implemented JSON-LD & llms.txt AEO signals, launched tight high-intent search & Meta retargeting campaigns, and wired GA4 + Clarity + CRM tracking.",
    impact:
      "Higher Google and AI-assistant visibility, lower cost per qualified lead, and transparent campaign-to-revenue attribution.",
    deliverables: [
      "Technical SEO audits, Core Web Vitals & Schema.org markup",
      "AEO / GEO optimization for ChatGPT, Gemini & Perplexity",
      "Google Search, Meta Ads & dedicated CRO landing pages",
      "GA4, Search Console, Microsoft Clarity & UTM attribution",
    ],
    tech: ["Google Analytics 4", "Google & Meta Ads", "Next.js", "Microsoft Clarity"],
  },
  {
    id: "mkt-branding-design",
    category: "SEO, Marketing & Branding",
    region: "Startups, Hospitality & Retail",
    projectType: "Corporate Branding, Visual Identity & UI/UX",
    title: "Complete Brand Identity Systems, Design Tokens & Launch Collateral (8+ Brands)",
    summary:
      "Crafted memorable corporate identities, logo suites, packaging/social kits, pitch decks, and Figma UI/UX design systems for emerging startups, resorts, cafes, and B2B platforms.",
    challenge:
      "Growing companies looked inconsistent across web, social media, and print collateral, hurting trust with enterprise buyers and international tourists.",
    solution:
      "Established unified brand guidelines covering typography, color systems, social templates, product UI systems in Figma, and cohesive web experiences.",
    impact:
      "Instant brand recognition across digital and physical touchpoints and faster frontend implementation from tokenized Figma libraries.",
    deliverables: [
      "Brand identity, typography & color guideline systems",
      "Figma component libraries & interactive product prototypes",
      "Social media visual kits, ad creatives & pitch decks",
      "WCAG-compliant web & mobile interface systems",
    ],
    tech: ["Figma", "Illustrator", "Photoshop", "Canva", "Tailwind CSS"],
  },
];
