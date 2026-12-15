import { BrainCircuit, LayoutPanelTop, Palette, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";

export const company = {
  name: "NetBots",
  legalName: "Net Bots (SMC-Private) Limited",
  tagline:
    "Custom software, AI automation, and growth marketing, engineered to scale. Based in Gilgit-Baltistan, serving clients globally.",
  email: "info@netbots.io",
  whatsapp: "+92 343 3757372",
  whatsappUrl: "https://wa.me/923433757372",
  address: "2nd Floor, Shah Plaza, Opp. Pakeeza Bakers, Near Karasmathang Chowk, Skardu",
  branchAddress: "Basement, Opp. Shah Plaza, Souq e Idrees Market, Murree Rd, Rawalpindi",
  mapUrl: "https://share.google/r6YFZyg2zUWz9tVaX",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/company/thenetbots" },
    { label: "Instagram", href: "https://instagram.com/thenetbots" },
    { label: "Facebook", href: "https://facebook.com/thenetbots" },
  ],
};

export const stats = [
  { value: "50", suffix: "+", label: "Systems Architected" },
  { value: "3", suffix: "", label: "Industries Served" },
  { value: "24/7", suffix: "", label: "Automated Operations" },
  { value: "4-12", suffix: "", label: "Week Delivery" },
];

export type Service = {
  id: string;
  slug: string;
  number: string;
  title: string;
  summary: string;
  technology: string;
  tools: string[];
  approach: string;
  impact: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "web-architecture",
    slug: "software-dev",
    number: "01",
    title: "Enterprise Web Architecture",
    summary:
      "Built on the MERN stack and Next.js for sub-second load times and SEO-first architecture.",
    technology: "React 19, Next.js 16, TypeScript, Node.js, Express, MongoDB, PostgreSQL",
    tools: [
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
      "Progressive Web Apps (PWAs) and enterprise portals with Server-Side Rendering (SSR) for near-instant load times.",
    impact: "Higher search rankings, zero user drop-off from lag, and a UI/UX built to convert.",
    icon: LayoutPanelTop,
  },
  {
    id: "ai-integration",
    slug: "ai-automation",
    number: "02",
    title: "Applied Artificial Intelligence",
    summary:
      "Local-first AI models and autonomous agents that process sensitive data securely, without compromising your privacy.",
    technology:
      "LLM APIs, LangGraph, Local-First Models (Ollama), RAG, Vector Databases",
    tools: [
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
      "Bespoke AI agents built around your specific business context, from intelligent customer service to automated data pipelines.",
    impact:
      "Drastic reduction in operational overhead; your business runs 24/7 on real-time, data-driven decisions.",
    icon: BrainCircuit,
  },
  {
    id: "digital-marketing",
    slug: "marketing",
    number: "03",
    title: "Strategic Digital Marketing",
    summary:
      "Data-backed SEO and paid campaigns engineered for aggressive, sustainable market capture.",
    technology: "Technical SEO, AEO/GEO, Precision PPC, CRO, Full-Funnel Analytics",
    tools: [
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
      "SEO, precision PPC, and conversion rate optimization (CRO), mapping full customer psychology from first click to final sale.",
    impact: "A predictable, scalable pipeline of qualified leads and a dominant digital footprint.",
    icon: TrendingUp,
  },
  {
    id: "secure-devops",
    slug: "devops",
    number: "04",
    title: "Secure Infrastructure & DevOps",
    summary:
      "Seamless SSL deployment, isolated container environments, robust database management for maximum uptime.",
    technology: "Docker, Kubernetes, Nginx, Linux Security, CI/CD, Cloudflare",
    tools: [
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
      "Seamless SSL deployment, isolated container environments, robust database management.",
    impact: "Maximum uptime, hardened data security, seamless scaling during traffic spikes.",
    icon: ShieldCheck,
  },
  {
    id: "ui-ux",
    slug: "ui-ux",
    number: "05",
    title: "UI/UX Design & Product Strategy",
    summary:
      "Human-crafted design systems, UX research, and WCAG-accessible interfaces engineered for conversion.",
    technology: "Figma Design Systems, Prototyping, Framer Motion, WCAG 2.2 AA, Tailwind",
    tools: [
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
      "Research-led information architecture, interactive prototypes, and component tokens before writing production code.",
    impact: "Faster onboarding, lower support volume, and higher trial-to-paid product conversion.",
    icon: Palette,
  },
];

export const techStack = [
  {
    category: "Frontend Development",
    items: [
      { name: "Next.js 16", note: "The React Framework for Production" },
      { name: "React 19", note: "A JavaScript library for building user interfaces" },
      { name: "WordPress", note: "World's most popular CMS platform" },
      { name: "Shopify", note: "Leading e-commerce platform" },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { name: "Node.js", note: "JavaScript runtime built on Chrome's V8 engine" },
      { name: "Python", note: "Programming language for AI and web development" },
      { name: "Go", note: "Open source programming language by Google" },
      { name: "Rust", note: "Systems programming language for performance" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "Docker", note: "Container platform for modern applications" },
      { name: "Kubernetes", note: "Container orchestration platform" },
      { name: "AWS", note: "Leading cloud computing platform" },
      { name: "Azure", note: "Microsoft's cloud computing service" },
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      { name: "TensorFlow", note: "Open source machine learning framework" },
      { name: "PyTorch", note: "Machine learning library for Python" },
      { name: "Jupyter", note: "Interactive computing and data science" },
      { name: "Pandas", note: "Data manipulation and analysis" },
    ],
  },
  {
    category: "Database & Storage",
    items: [
      { name: "MongoDB", note: "NoSQL database for modern applications" },
      { name: "PostgreSQL", note: "Advanced open source database" },
      { name: "Redis", note: "In-memory data structure store" },
      { name: "MySQL", note: "Popular open-source database" },
    ],
  },
  {
    category: "Tools & Testing",
    items: [
      { name: "Jest", note: "JavaScript testing framework" },
      { name: "Git", note: "Version control system" },
      { name: "GitHub", note: "Development platform and hosting" },
      { name: "VS Code", note: "Popular code editor" },
    ],
  },
];

export const products = [
  {
    id: "hotel-sync",
    name: "Hotel Sync",
    tagline: "Tourism & Hospitality Command Center",
    description:
      "Unifies front desk, housekeeping, and global booking engines into one responsive dashboard.",
    target: "Hotels, resorts, regional tourism boards.",
    link: { label: "Explore Platform", href: "/products/hotel-sync", internal: true },
  },
  {
    id: "accounta",
    name: "Accounta",
    tagline: "Advanced Financial Intelligence",
    description:
      "Automated reconciliation, multi-currency reporting, and tax compliance, with predictive analytics for real-time cash flow visibility.",
    target: "SMEs and enterprise finance teams.",
    link: null,
  },
  {
    id: "synapse-os",
    name: "Synapse OS",
    tagline: "The Operating System for Your HealthCare Business",
    description:
      "Automated workflows, secure data management, and intelligent insights to streamline your clinic, hospital and pharmacy operations and boost productivity.",
    target: "Hospitals, clinics, pharmacies, healthcare providers.",
    link: { label: "Explore Platform", href: "/products/synapse-os", internal: true },
  },
  {
    id: "gmap-scraper",
    name: "G-Map Scraper",
    tagline: "High-Speed Business Lead Generation",
    description:
      "Extracts verified B2B leads, contact numbers, ratings, and business profiles directly from Google Maps at scale.",
    target: "Marketing teams, agencies, sales departments.",
    link: null,
  },
];

export const testimonials = [
  {
    quote:
      "NetBots rebuilt our fragmented dispatch and invoicing stack into a unified Next.js and AI-assisted operations portal in under ten weeks. Our regional teams now process twice the volume with zero manual reconciliation.",
    name: "Marcus Vance",
    role: "VP of Engineering, Northbridge Logistics (London, UK)",
  },
  {
    quote:
      "Finding an engineering partner that takes data sovereignty and local-first AI seriously is rare. NetBots delivered an isolated, privacy-preserving triage workflow that passed our internal compliance review on the first audit.",
    name: "Elena Lindqvist",
    role: "Director of Digital Operations, NordicCare Clinics (Stockholm, Sweden)",
  },
  {
    quote:
      "From initial architecture audit to production rollout, NetBots communicated with total clarity. Their automation pipeline eliminated double-bookings and cut our front-desk onboarding time in half.",
    name: "David Kowalski",
    role: "Managing Partner, Crestline Hospitality Group (Toronto, Canada)",
  },
  {
    quote:
      "NetBots transformed our manual auditing process into an automated, sub-second workspace. Their custom AI agents saved our operations over 30 hours a week.",
    name: "Hamza Ali",
    role: "Director of Operations, Apex Global Solutions",
  },
  {
    quote:
      "The Hotel Sync platform is incredibly responsive. We saw a 40% increase in direct bookings in our first two months of deployment.",
    name: "Zeeshan Ahmed",
    role: "General Manager, Karakoram Resorts",
  },
  {
    quote:
      "Accounta has made financial reconciliation effortless across our multi-currency operations. Highly recommended systems architecture team.",
    name: "Sara Khan",
    role: "Chief Financial Officer, Lumina Tech Group",
  },
];

export const leaders = [
  {
    name: "Syed Saqlain Abbas",
    role: "Founder & CEO",
    photo: "/images/saqlain-ceo.avif",
    bio: "Systems architect and full-stack software engineer with deep expertise in enterprise web architecture, autonomous agentic workflows, and distributed cloud computing. Syed Saqlain founded NetBots to bring enterprise-grade technical capability and scalable engineering to ambitious businesses in Pakistan and globally.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/syedsaqlainabbas110", external: true },
      { label: "saqlain@netbots.io", href: "mailto:saqlain@netbots.io", external: false },
      { label: "+92-3475484803", href: "tel:+923475484803", external: false },
    ],
  },
  {
    name: "Karamat Ali Yousufi",
    role: "Chief Operating Officer (COO)",
    photo: "/images/karamat-coo.avif",
    bio: "Operations strategist, digital marketing expert, and software engineer directing technical operations, conversion funnels, and enterprise client relationships at NetBots. Karamat bridges high-conversion digital marketing psychology with full-stack engineering to ensure client platforms scale predictably and drive sustainable growth.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/dev-karamat-ali", external: true },
      { label: "karamat@netbots.io", href: "mailto:karamat@netbots.io", external: false },
      { label: "+92-3554135815", href: "tel:+923554135815", external: false },
    ],
  },
];

export const principles = [
  {
    title: "Data Sovereignty & Security by Architecture",
    text: "Enterprise systems must protect proprietary intelligence at the infrastructure layer. We engineer isolated Docker environments, hardened Linux servers, and local-first AI pipelines so sensitive operational and clinical data never leaves your controlled perimeter.",
  },
  {
    title: "Elastic Scalability Without Technical Debt",
    text: "We reject brittle monoliths and off-the-shelf workarounds. Every platform is architected with modular services, strict type safety, and automated CI/CD so performance remains predictable from 10 concurrent users to 100,000+.",
  },
  {
    title: "Operational Leverage Through Applied AI",
    text: "Your leadership and operations teams should focus on strategic decisions, not manual reconciliation. We deploy autonomous agentic workflows and real-time integrations that eliminate repetitive bottlenecks around the clock.",
  },
];

export const specialties = [
  "Finance & SMEs",
  "Hospitality",
  "Healthcare",
  "MERN Stack",
  "Next.js",
  "Docker",
  "AI Agents",
  "Local-First AI",
];

export const faqs = [
  {
    q: "What industries does NetBots specialize in?",
    a: "NetBots primarily serves finance/SME operations, hospitality and tourism, and healthcare/pharmacy sectors, alongside general enterprise web and AI engineering across other industries.",
  },
  {
    q: "What makes NetBots' AI approach different?",
    a: "We prioritize local-first, privacy-preserving AI deployment, meaning sensitive client data can be processed without being routed through third-party model providers, which matters most for finance and healthcare clients.",
  },
  {
    q: "How long does a typical project take?",
    a: "Most projects are delivered within 4-12 weeks depending on scope and complexity. We provide a detailed timeline estimate during your free architecture audit.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. We offer dedicated post-launch support packages including bug fixes, performance monitoring, feature iterations, and 24/7 uptime guarantees for mission-critical systems.",
  },
  {
    q: "What is the NetBots Free Architecture Audit?",
    a: "A no-obligation technical review where our architects assess your current systems, identify inefficiencies, and recommend a scoped path forward, before you commit to anything.",
  },
  {
    q: "Where is NetBots located, and do you work with international clients?",
    a: "NetBots is headquartered in Skardu, Gilgit-Baltistan, Pakistan, and serves clients globally via remote-first delivery.",
  },
  {
    q: "Do you offer local-first / on-premise AI deployment for data-sensitive industries?",
    a: "Yes. Our AI implementations can run entirely on your infrastructure, so no data leaves your environment unless you explicitly choose to use external APIs.",
  },
  {
    q: "What technologies do you use?",
    a: "Our core stack includes React, Next.js, Node.js, MongoDB (MERN), Docker, Nginx, and various LLM/AI frameworks. We select the best tools for each project rather than forcing a one-size-fits-all approach.",
  },
  {
    q: "Can you work with our existing systems?",
    a: "Absolutely. We specialize in integrating with and modernizing existing infrastructure, not ripping and replacing. Our microservices approach means new capabilities can be layered on top of what you already have.",
  },
  {
    q: "How do you handle data security and compliance?",
    a: "We prioritize data sovereignty with secure environments, Linux-based server protocols, and local-first AI implementations. Your proprietary data stays yours, never routed through third-party providers unless you choose.",
  },
];

export const aboutFaqs = [
  {
    q: "Where is NetBots headquartered?",
    a: "NetBots is headquartered in Skardu, Gilgit-Baltistan, Pakistan, serving both local enterprises and global clients with high-end software solutions.",
  },
  {
    q: "What core services does NetBots offer?",
    a: "We specialize in enterprise web architecture, autonomous AI agents and integrations, and ROI-driven digital marketing campaigns.",
  },
  {
    q: "Why choose an agency in Gilgit-Baltistan?",
    a: "Our location enforces a disciplined engineering culture: we build systems that are inherently cost-effective, highly reliable, and optimized for performance under any infrastructure constraints.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  department:
    | "Engineering Leadership"
    | "Sales & Growth Leadership"
    | "Full-Stack Engineering"
    | "Creative & Design"
    | "Digital Marketing"
    | "Business Development"
    | "Global Representatives";
  photo: string | null;
};

export const teamMembers: TeamMember[] = [
  // 1. Head of Engineering
  {
    name: "Ahsan",
    role: "Head of Engineering",
    department: "Engineering Leadership",
    photo: "/team/ahsan.avif",
  },
  // 2. Head of Sales / Business Development
  {
    name: "Afaq",
    role: "Head of Business Development",
    department: "Sales & Growth Leadership",
    photo: "/team/afaq.avif",
  },
  // 3. Head of Marketing
  {
    name: "Asfan Malik",
    role: "Head of Growth & Marketing",
    department: "Sales & Growth Leadership",
    photo: "/images/asfan-cmo.avif",
  },
  // 4. Developers
  {
    name: "Farooq",
    role: "Full-Stack Developer",
    department: "Full-Stack Engineering",
    photo: "/team/farooq.avif",
  },
  {
    name: "Shebaz",
    role: "Full-Stack Developer",
    department: "Full-Stack Engineering",
    photo: "/team/shahbaz.avif",
  },
  // 5. Designers
  {
    name: "Sibtain",
    role: "Graphic Designer",
    department: "Creative & Design",
    photo: "/team/sibtain.avif",
  },
  {
    name: "Ibrahim",
    role: "Graphic Designer",
    department: "Creative & Design",
    photo: "/team/ibrahim.avif",
  },
  // 6. Marketers
  {
    name: "Danish",
    role: "Social Media Manager",
    department: "Digital Marketing",
    photo: "/team/danish.avif",
  },
  {
    name: "Samad",
    role: "Social Media & Brand Executive",
    department: "Digital Marketing",
    photo: "/team/samad.avif",
  },
  {
    name: "Hasnain",
    role: "Digital Marketer",
    department: "Digital Marketing",
    photo: "/team/hasnain.avif",
  },
  // 7. Business Development Team
  {
    name: "Dawood",
    role: "Business Development Executive",
    department: "Business Development",
    photo: "/team/dawood.avif",
  },
  {
    name: "Ismail",
    role: "Business Development Representative",
    department: "Business Development",
    photo: "/team/ismail.avif",
  },
  {
    name: "Rizwan",
    role: "Business Development Representative",
    department: "Business Development",
    photo: "/team/rizwan.avif",
  },
  {
    name: "Ashar",
    role: "Business Development Representative",
    department: "Business Development",
    photo: "/team/ashar.avif",
  },
  // 8. Global Representatives
  {
    name: "Muntazir Mehdi",
    role: "Regional Representative - USA",
    department: "Global Representatives",
    photo: "/team/muntazir.avif",
  },
  {
    name: "Waseem",
    role: "Regional Representative - EUROPE",
    department: "Global Representatives",
    photo: "/team/waseem.avif",
  },
];
