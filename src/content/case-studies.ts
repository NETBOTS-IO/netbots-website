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
  | "Healthcare & Pharmacy"
  | "Tourism & Portals"
  | "AI Bots & Automation"
  | "Marketing & Sales Growth"
  | "Software & Startups";

export type PortfolioProject = {
  id: string;
  category: PortfolioCategory;
  client: string;
  projectType: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  deliverables: string[];
  tech: string[];
  logos: Array<{ name: string; src: string }>;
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

export const caseStudies: CaseStudy[] = [
  {
    id: "avicena-healthcare",
    industry: "Healthcare & Pharmacy",
    client: "Avicena Health Care / Synapse OS",
    title: "Patient management, clinical EMR, and pharmacy control for Avicena Health Care",
    summary:
      "Built a unified healthcare and pharmacy management system enabling Avicena Health Care to manage patient records, prescriptions, billing, and medicine inventory from one platform.",
    challenge:
      "Disconnected paper registers, manual patient follow-ups, and separate pharmacy counters caused slow check-ins, prescription re-entry errors, and difficulty tracking stock and expiry.",
    built:
      "Engineered a complete Patient & Pharmacy Management System (powered by Synapse OS architecture) with patient registration, visit history, e-prescriptions, pharmacy POS, batch/expiry tracking, and role-based access control.",
    outcome:
      "Unified patient records and pharmacy dispensing into one fast workflow, cutting prescription errors, eliminating expired shelf waste, and speeding up patient check-ins.",
    tags: ["Healthcare", "Patient Management", "Pharmacy POS", "Next.js", "PostgreSQL"],
    image: media.casePharma,
    imageAlt: "Pharmacist managing prescriptions and inventory on a digital healthcare POS terminal",
  },
  {
    id: "hotel-sync",
    industry: "Hospitality & Tourism",
    client: "Regional Hotels & Tour Operators",
    title: "Unifying hotel operations and tour booking portals across regional hospitality",
    summary:
      "Engineered HotelSync offline-first PMS alongside custom booking websites and operations portals for hotels, resorts, and multi-day tour operators.",
    challenge:
      "Disconnected front-desk spreadsheets, manual room/itinerary tracking, and unreliable internet caused double-bookings and slow inquiry turnaround.",
    built:
      "Delivered HotelSync (0ms LAN sync, company block booking, fleet registry, WhatsApp owner reports) plus custom web portals for tour operators to manage packages, bookings, and leads.",
    outcome:
      "Zero double-bookings, instant multi-terminal visibility across reception and management, and streamlined direct online inquiries.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Offline PMS", "Booking Portal"],
    image: media.caseHotel,
    imageAlt: "Mountain hotel reception running a unified booking and room availability dashboard",
  },
  {
    id: "accounta",
    industry: "Finance & Operations",
    client: "SME Finance & Multi-Branch Enterprises",
    title: "Automating financial reconciliation and reporting for growing SMEs with Accounta",
    summary:
      "Built a comprehensive financial intelligence platform that cut monthly close time and eliminated manual spreadsheet errors across multi-currency operations.",
    challenge:
      "Manual reconciliation processes consuming 40+ hours per month, with multi-currency reporting mistakes and delayed month-end closes.",
    built:
      "Built Accounta, a full financial intelligence SaaS platform with automated ledger reconciliation, multi-currency reporting, tax compliance modules, and cash flow analytics.",
    outcome:
      "Significantly reduced monthly close cycles and eliminated manual data entry errors across multi-branch finance teams.",
    tags: ["Node.js", "React", "MongoDB", "Finance Automation", "SaaS"],
    image: media.caseFinance,
    imageAlt: "Financial intelligence dashboard open on a laptop beside accounting ledgers",
  },
];

export const aiBotVariants: AiBotVariant[] = [
  {
    id: "personal-ai-assistant",
    badge: "Variant 01 · Executive & Productivity",
    title: "Personal AI Assistant",
    subtitle: "Private daily operations copilot for founders, managers, and teams",
    description:
      "A private AI assistant connected to your internal documents, schedules, and tasks. Summarizes daily priorities, answers questions from company SOPs, drafts replies, and runs on local-first or enterprise zero-retention models.",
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
  {
    id: "proj-avicena",
    category: "Healthcare & Pharmacy",
    client: "Avicena Health Care",
    projectType: "Patient & Pharmacy Management System",
    title: "End-to-End Patient Management & Pharmacy Control for Avicena Health Care",
    summary:
      "Designed and deployed a unified healthcare operations platform allowing Avicena Health Care to manage patient intake, clinical history, prescriptions, and pharmacy inventory in real time.",
    challenge:
      "Paper-based patient files and separate pharmacy billing slowed down patient check-ins, made longitudinal patient history hard to retrieve, and created inventory reconciliation gaps.",
    solution:
      "Built a tailored Patient & Pharmacy Management System featuring digital patient profiles, visit and prescription logs, integrated pharmacy POS, stock/expiry alerts, and role-based staff permissions.",
    impact:
      "Faster patient registration and follow-ups, unified clinical-to-pharmacy billing, and accurate daily stock and revenue visibility.",
    deliverables: [
      "Patient registration & electronic medical visit history",
      "Doctor-to-pharmacy prescription & dispensing workflow",
      "Batch, expiry, and supplier stock alerts",
      "Role-based access for doctors, reception & pharmacists",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    logos: [{ name: "Avicena Health Care", src: "/client-logos/avicena.avif" }],
  },
  {
    id: "proj-dhs-rmc",
    category: "Healthcare & Pharmacy",
    client: "DHS Healthcare Services & RMC Clinical Center",
    projectType: "Clinical Operations & Healthcare Systems",
    title: "Digital Clinical Workflows & Healthcare Management Systems",
    summary:
      "Implemented clinical scheduling, patient billing, and department coordination modules for regional healthcare providers and diagnostic centers.",
    challenge:
      "Multiple clinical desks relied on disconnected logs for appointments, diagnostics, and patient billing.",
    solution:
      "Deployed structured clinical software modules with unified patient IDs, lab/pharmacy billing tracking, and clean reporting dashboards.",
    impact:
      "Reduced front-desk bottlenecks and gave clinic administrators accurate daily patient and revenue tracking.",
    deliverables: [
      "Centralized patient intake & appointment tracking",
      "Department-wise billing & receipt history",
      "Clean administrative reporting dashboards",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    logos: [
      { name: "DHS Healthcare Services", src: "/client-logos/dhs.avif" },
      { name: "RMC Clinical Center", src: "/client-logos/rmc.avif" },
    ],
  },
  {
    id: "proj-tour-portals-1",
    category: "Tourism & Portals",
    client: "Eco Tourism Pakistan, Summit Treks & Tourmaker Travel Agency",
    projectType: "Custom Websites + Tour Booking Web Portals",
    title: "High-Converting Tour Websites With Custom Booking & Operations Portals",
    summary:
      "Built custom tourism websites paired with dedicated back-office web portals so tour operators can showcase expeditions, manage itineraries, and process group bookings seamlessly.",
    challenge:
      "Tour operators were relying on static brochure sites and scattered WhatsApp/Excel sheets to track custom itineraries, group departures, and international inquiries.",
    solution:
      "Engineered responsive SEO-first websites connected to custom web portals featuring dynamic package/itinerary builders, inquiry and booking management, and client communication tracking.",
    impact:
      "Elevated international brand credibility, increased organic search visibility, and centralized every tour inquiry and booking inside one portal.",
    deliverables: [
      "Custom SEO-optimized tour showcase websites",
      "Admin web portal for packages, itineraries & pricing",
      "Booking inquiry capture & departure status tracking",
      "Fast mobile experience for international travelers",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Sanity CMS"],
    logos: [
      { name: "Eco Tourism Pakistan", src: "/client-logos/ecoutourism.avif" },
      { name: "Summit Treks", src: "/client-logos/summit.avif" },
      { name: "Tourmaker Travel Agency", src: "/client-logos/tourmaker.avif" },
    ],
  },
  {
    id: "proj-tour-portals-2",
    category: "Tourism & Portals",
    client: "Northscape Adventures, Hasan Sadpara Expedition & Trans Karakoram",
    projectType: "Expedition Platforms & Client Portals",
    title: "Expedition Web Platforms & Digital Operations Portals for Karakoram Operators",
    summary:
      "Delivered authoritative expedition websites and operational portals tailored for trekking, mountaineering, and adventure travel companies across Gilgit-Baltistan.",
    challenge:
      "High-ticket adventure travelers expect detailed route breakdowns, safety credentials, and responsive digital booking flows before committing to expeditions.",
    solution:
      "Designed storytelling-led destination websites with structured expedition timelines, custom quote/booking portals, and automated lead alerts.",
    impact:
      "Stronger direct booking conversion from international trekkers and streamlined trip coordination for operations teams.",
    deliverables: [
      "Destination & expedition showcase architecture",
      "Custom quote & group inquiry web portal",
      "Technical SEO for adventure & trekking keywords",
    ],
    tech: ["Next.js", "React", "Node.js", "MongoDB", "Cloudflare"],
    logos: [
      { name: "Northscape Adventures", src: "/client-logos/northscape.avif" },
      { name: "Hasan Sadpara Expedition", src: "/client-logos/hasansadpara.avif" },
      { name: "Trans Karakoram Enterprise", src: "/client-logos/trans-karakoram.avif" },
    ],
  },
  {
    id: "proj-belenia-klooma",
    category: "Software & Startups",
    client: "Belenia Luxury Hotel & Klooma Digital",
    projectType: "Custom Web Platforms & Brand Engineering",
    title: "Digital Platform Engineering for Belenia Luxury Hotel & Klooma",
    summary:
      "Delivered custom web architecture, responsive UI/UX, and scalable digital platforms for Belenia Luxury Hotel and Klooma Digital.",
    challenge:
      "Both brands required a polished, high-speed digital presence that stood out from generic templates and converted visitors cleanly on desktop and mobile.",
    solution:
      "Crafted custom frontends with intentional brand typography, structured service/property showcases, fast media optimization, and direct inquiry workflows.",
    impact:
      "Faster page loads, elevated brand trust, and smooth lead and customer engagement across devices.",
    deliverables: [
      "Custom UI/UX design system & responsive frontend",
      "High-speed media delivery & SEO metadata",
      "Direct booking & partner inquiry integration",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma"],
    logos: [
      { name: "Belenia Luxury Hotel", src: "/client-logos/belenia.avif" },
      { name: "Klooma Digital", src: "/client-logos/klooma.avif" },
    ],
  },
  {
    id: "proj-startups-enterprise",
    category: "Software & Startups",
    client: "Blocket Tech, Mapseeker GIS, MTP Logistics & Zamitix Global",
    projectType: "Startup MVPs, GIS & Logistics Software",
    title: "Custom Web Applications, Startup MVPs & Operational Portals",
    summary:
      "Partnered with emerging tech startups, GIS teams, and logistics operators to build bespoke web platforms, dispatch portals, and scalable APIs.",
    challenge:
      "Startups and specialized B2B operators needed tailored software built around unique mapping, logistics, and operational workflows rather than off-the-shelf templates.",
    solution:
      "Engineered modular full-stack applications using technology-agnostic architectures spanning Next.js, Node.js, Python, and cloud-hosted SQL/NoSQL databases.",
    impact:
      "Accelerated product launches and gave growing teams reliable software they own 100%.",
    deliverables: [
      "Full-stack startup MVP & admin dashboards",
      "Logistics, GIS & partner portal workflows",
      "Containerized cloud deployment & CI/CD",
    ],
    tech: ["TypeScript", "Next.js", "Node.js", "Python", "Docker", "PostgreSQL"],
    logos: [
      { name: "Blocket Tech", src: "/client-logos/blocket.avif" },
      { name: "Mapseeker GIS Technologies", src: "/client-logos/mapseeker.avif" },
      { name: "MTP Logistics", src: "/client-logos/mtp.avif" },
      { name: "Zamitix Global", src: "/client-logos/zamitix.avif" },
    ],
  },
  {
    id: "proj-ai-bots",
    category: "AI Bots & Automation",
    client: "Multi-Industry Enterprise & SME Deployments",
    projectType: "4 Production AI Bot & Automation Variants",
    title: "Personal AI Assistants, WhatsApp CRM Bots & Operational AI Agents",
    summary:
      "Built and deployed four specialized AI bot architectures across client organizations: Personal AI Assistants, Automated WhatsApp CRM Bots, Customer Support & Booking Bots, and Document/Reporting Agents.",
    challenge:
      "Teams were losing leads to delayed WhatsApp replies, spending hours searching internal documents, and manually copying invoice and daily shift data.",
    solution:
      "Engineered specialized AI agents grounded in private RAG knowledge bases and connected via secure APIs to WhatsApp Business, CRMs, calendars, and accounting ledgers.",
    impact:
      "Instant 24/7 response times, automated CRM lead qualification, and substantial weekly time savings across sales and operations.",
    deliverables: [
      "Personal AI Assistant (private RAG & executive summaries)",
      "Automated WhatsApp CRM Bot (24/7 lead capture & CRM sync)",
      "Website & Hospitality Booking Support Chatbot",
      "Invoice Extraction & Daily WhatsApp Owner Reporting Agent",
    ],
    tech: ["Claude / OpenAI", "Ollama", "LangGraph", "n8n Workflows", "Python", "FastAPI"],
    logos: [],
  },
  {
    id: "proj-hospitality-growth-1",
    category: "Marketing & Sales Growth",
    client: "Harriotx (Harriot Hotel & Suites), Bzangmo & Yak and Bull Cafe",
    projectType: "Social Media, Paid Ads, Leads & Direct Sales",
    title: "Social Media Growth, Paid Campaigns & Direct Sales for Hotels & Restaurants",
    summary:
      "Managed full-funnel social media marketing, creative campaigns, and targeted paid acquisition for Harriotx, Bzangmo Hospitality, and Yak and Bull Cafe to drive table bookings, room inquiries, and direct sales.",
    challenge:
      "Hotels, upscale restaurants, and specialty cafes needed consistent visibility among both local diners and incoming tourists to convert social attention into actual bookings and orders.",
    solution:
      "Executed cohesive brand content calendars, short-form reels, targeted Meta & Google Ads, local search optimization, and direct WhatsApp/booking conversion funnels.",
    impact:
      "Consistent growth in qualified inquiries, higher repeat footfall, and measurable increases in direct reservations and cafe/restaurant sales.",
    deliverables: [
      "Social media strategy, reels & brand visual creatives",
      "Geo-targeted Meta & Google Ads for tourists & locals",
      "Direct WhatsApp & reservation conversion funnels",
      "Google Business Profile & local search visibility",
    ],
    tech: ["Google & Meta Ads", "Google Analytics 4", "Canva", "Figma"],
    logos: [
      { name: "Harriot Hotel & Suites", src: "/client-logos/harriot.avif" },
      { name: "Bzangmo Hospitality", src: "/client-logos/bzangmo.avif" },
      { name: "Yak and Bull Cafe", src: "/client-logos/yakandbullcafe.avif" },
    ],
  },
  {
    id: "proj-hospitality-growth-2",
    category: "Marketing & Sales Growth",
    client: "Allied Hotel & Resort, Holiday Resort Skardu, Nazara Resort & Noregna",
    projectType: "Hospitality Digital Growth & Direct Booking Systems",
    title: "Peak-Season Digital Marketing & Direct Booking Enablement for Resorts",
    summary:
      "Supported hotels and resorts across Gilgit-Baltistan with digital brand positioning, seasonal lead-generation campaigns, and direct reservation systems.",
    challenge:
      "Heavy reliance on third-party OTAs reduced profit margins and left resorts without direct repeat-guest pipelines.",
    solution:
      "Built direct-booking digital touchpoints paired with seasonal social/search campaigns and HotelSync front-desk operations.",
    impact:
      "Higher share of commission-free direct bookings and stronger brand recall during peak tourism seasons.",
    deliverables: [
      "Seasonal room-booking ad campaigns & social presence",
      "Direct inquiry funnels reducing OTA dependency",
      "Front-desk & guest communication workflow alignment",
    ],
    tech: ["Google & Meta Ads", "Next.js", "Google Analytics 4", "WhatsApp CRM"],
    logos: [
      { name: "Allied Hotel & Resort", src: "/client-logos/allied.avif" },
      { name: "Holiday Resort Skardu", src: "/client-logos/holiday-resort.avif" },
      { name: "Nazara Resort", src: "/client-logos/nazararesort.avif" },
      { name: "Noregna Hospitality", src: "/client-logos/noregna.avif" },
    ],
  },
];
