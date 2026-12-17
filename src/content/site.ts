export { servicesData as services, type ServiceItem as Service } from "./servicesData";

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

export const techStack = [
  {
    category: "Frontend, Mobile & CMS",
    summary: "Sub-second web applications, native mobile experiences, and headless publishing.",
    items: [
      { name: "Next.js 16", note: "Full-stack React framework with App Router & SSR" },
      { name: "React 19", note: "Server & client UI component architecture" },
      { name: "TypeScript", note: "End-to-end strict type safety" },
      { name: "Tailwind CSS", note: "Design-token utility styling system" },
      { name: "Shadcn UI", note: "Accessible headless UI primitives" },
      { name: "Framer Motion", note: "Production-grade layout & gesture motion" },
      { name: "React Native", note: "Cross-platform iOS & Android apps" },
      { name: "Flutter", note: "High-FPS native compiled mobile UI" },
      { name: "Three.js", note: "Interactive 3D & WebGL product scenes" },
      { name: "Astro", note: "Zero-JS static & content-first sites" },
      { name: "Vue.js", note: "Progressive reactive frontend apps" },
      { name: "Sanity CMS", note: "Real-time structured content studio" },
      { name: "Payload CMS", note: "TypeScript-native headless CMS" },
      { name: "WordPress", note: "Custom enterprise themes & plugins" },
      { name: "WooCommerce", note: "Scalable custom e-commerce stores" },
    ],
  },
  {
    category: "Backend, APIs & ORMs",
    summary: "Resilient microservices, typed APIs, real-time sockets, and high-throughput runtimes.",
    items: [
      { name: "Node.js", note: "Event-driven JavaScript server runtime" },
      { name: "Express.js", note: "Lightweight REST API & middleware layer" },
      { name: "NestJS", note: "Enterprise modular TypeScript backend" },
      { name: "Python", note: "Core language for AI, APIs & automation" },
      { name: "FastAPI", note: "High-performance async Python APIs" },
      { name: "Go", note: "Concurrent cloud services & CLI tooling" },
      { name: "Rust", note: "Memory-safe ultra-low-latency systems" },
      { name: "Bun", note: "High-speed JS runtime & package manager" },
      { name: "GraphQL", note: "Typed federated API query layer" },
      { name: "tRPC", note: "End-to-end typesafe client-server RPC" },
      { name: "Prisma ORM", note: "Type-safe database schema & migrations" },
      { name: "Socket.IO", note: "Bi-directional real-time event streams" },
      { name: "Laravel", note: "Rapid enterprise PHP web platforms" },
      { name: "OpenAPI / Swagger", note: "Contract-first API documentation" },
    ],
  },
  {
    category: "AI, Autonomous Agents & ML",
    summary: "Local-first LLMs, agentic orchestration, RAG pipelines, and custom ML workflows.",
    items: [
      { name: "Claude / OpenAI", note: "Frontier reasoning & tool-use models" },
      { name: "Ollama", note: "Private local-first LLM inference" },
      { name: "n8n Workflows", note: "Visual agentic & webhook automation" },
      { name: "PyTorch", note: "Deep learning research & production" },
      { name: "TensorFlow", note: "Scalable neural model deployment" },
      { name: "Hugging Face", note: "Open-weights transformers & embeddings" },
      { name: "Scikit-Learn", note: "Predictive analytics & classical ML" },
      { name: "Pandas", note: "High-speed tabular data pipelines" },
      { name: "Jupyter", note: "Interactive ML prototyping & notebooks" },
      { name: "OpenCV", note: "Computer vision & document OCR" },
      { name: "Streamlit", note: "Internal AI evaluation & data apps" },
    ],
  },
  {
    category: "Databases & Real-Time Storage",
    summary: "Transactional RDBMS, document stores, edge caches, and vector search engines.",
    items: [
      { name: "PostgreSQL", note: "Primary relational & pgvector store" },
      { name: "MongoDB", note: "Flexible distributed document database" },
      { name: "Redis", note: "Sub-millisecond caching & job queues" },
      { name: "Supabase", note: "Postgres auth, storage & edge APIs" },
      { name: "Firebase", note: "Real-time sync & push notifications" },
      { name: "MySQL", note: "Proven relational OLTP workloads" },
      { name: "SQLite", note: "Zero-latency offline desktop storage" },
      { name: "Elasticsearch", note: "Full-text & semantic search indexing" },
      { name: "DuckDB", note: "In-process analytical SQL engine" },
      { name: "DynamoDB", note: "Serverless single-digit-ms NoSQL" },
    ],
  },
  {
    category: "Cloud, DevOps & Observability",
    summary: "Container orchestration, edge WAF security, IaC, and 24/7 telemetry.",
    items: [
      { name: "Docker", note: "Isolated reproducible containers" },
      { name: "Kubernetes", note: "Auto-scaling container orchestration" },
      { name: "AWS", note: "EC2, ECS, S3, RDS & Lambda cloud" },
      { name: "Google Cloud", note: "Cloud Run, Vertex AI & BigQuery" },
      { name: "Microsoft Azure", note: "Enterprise identity & cloud workloads" },
      { name: "Cloudflare", note: "Zero-trust WAF, DNS & edge Workers" },
      { name: "Vercel", note: "Global edge deployment & previews" },
      { name: "DigitalOcean", note: "Predictable VPS & managed clusters" },
      { name: "Nginx", note: "Hardened reverse proxy & TLS routing" },
      { name: "Linux", note: "Hardened production server OS" },
      { name: "Terraform", note: "Repeatable Infrastructure as Code" },
      { name: "GitHub Actions", note: "Automated CI/CD build & test gates" },
      { name: "Grafana", note: "Real-time infrastructure dashboards" },
      { name: "Prometheus", note: "Time-series metrics & alerting" },
      { name: "Sentry", note: "Production error & trace monitoring" },
      { name: "Apache Kafka", note: "High-throughput event streaming" },
    ],
  },
  {
    category: "Design, Testing & Engineering Ops",
    summary: "Design systems, end-to-end test automation, and disciplined sprint delivery.",
    items: [
      { name: "Figma", note: "Collaborative UI systems & tokens" },
      { name: "Storybook", note: "Isolated component workbench" },
      { name: "Webflow", note: "Rapid interactive marketing builds" },
      { name: "Playwright", note: "Cross-browser E2E test suites" },
      { name: "Vitest", note: "Lightning-fast unit & integration tests" },
      { name: "Jest", note: "Reliable JS/TS test runner" },
      { name: "Cypress", note: "Interactive browser regression QA" },
      { name: "Postman", note: "API contract & collection testing" },
      { name: "Git", note: "Distributed version control" },
      { name: "GitHub", note: "Code review, security & releases" },
      { name: "GitLab", note: "Self-hosted repos & DevSecOps" },
      { name: "pnpm", note: "Fast monorepo dependency management" },
      { name: "ESLint", note: "Automated static code quality" },
      { name: "Linear", note: "High-velocity engineering sprints" },
      { name: "Jira", note: "Enterprise agile project tracking" },
      { name: "Notion", note: "Living technical architecture docs" },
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
    role: "Founder & Chief Executive Officer (CEO)",
    photo: "/images/saqlain-ceo.avif",
    bio: "Systems architect and full-stack software engineer specializing in enterprise web architecture, autonomous agentic workflows, and distributed cloud computing. Founded NetBots to deliver scalable engineering and cloud DevOps solutions globally.",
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
    bio: "Operations strategist and software engineer directing technical operations, Agile project delivery, and client success. Bridges full-stack engineering with growth strategy to ensure predictable, scalable project delivery.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/dev-karamat-ali", external: true },
      { label: "karamat@netbots.io", href: "mailto:karamat@netbots.io", external: false },
      { label: "+92-3554135815", href: "tel:+923554135815", external: false },
    ],
  },
];

export const principles = [
  {
    title: "Technical Rigor",
    text: "Enterprise scalability, cloud security, and resilient architecture.",
  },
  {
    title: "Agile Execution",
    text: "Transparent sprint delivery, continuous integration, and rapid deployment.",
  },
  {
    title: "Client-First Growth",
    text: "Bridging technical architecture with business revenue goals.",
  },
];

export const specialties = [
  "Finance & SMEs",
  "Hospitality",
  "Healthcare",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Docker",
  "Kubernetes",
  "Ollama",
  "Cloudflare",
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
    | "Enterprise Systems"
    | "AI & Autonomous Systems"
    | "Sales & Growth Leadership"
    | "Global Leadership"
    | "Engineering & Product Design"
    | "Growth & Digital Marketing"
    | "Business Development Team";
  photo: string | null;
  bio?: string;
};

export const departmentHeads: TeamMember[] = [
  {
    name: "Ahsan",
    role: "Head of Enterprise Engineering & ERP Systems",
    department: "Enterprise Systems",
    photo: "/team/ahsan.avif",
    bio: "Leads large-scale ERP architectures, legacy system modernization, Scrum sprint delivery, CI/CD pipelines, and enterprise QA standards.",
  },
  {
    name: "Zuhair",
    role: "Head of AI & Autonomous Systems",
    department: "AI & Autonomous Systems",
    photo: "/team/zuhair.avif",
    bio: "Leads applied AI engineering, autonomous multi-agent workflows, local-first LLM pipelines, and intelligent automation platforms.",
  },
  {
    name: "Afaq",
    role: "Head of Business Development",
    department: "Sales & Growth Leadership",
    photo: "/team/afaq.avif",
    bio: "Drives global client acquisition, strategic partnerships, sales operations, and outbound B2B pipeline development.",
  },
  {
    name: "Asfan Malik",
    role: "Head of Growth & Marketing",
    department: "Sales & Growth Leadership",
    photo: "/images/asfan-cmo.avif",
    bio: "Directs performance marketing, growth campaigns, conversion rate optimization (CRO), and digital analytics.",
  },
  {
    name: "Muntazir Mehdi",
    role: "Regional Director, United States",
    department: "Global Leadership",
    photo: "/team/muntazir.avif",
    bio: "Manages US market expansion, North American client partnerships, and local account success.",
  },
  {
    name: "Waseem",
    role: "Regional Director, Europe",
    department: "Global Leadership",
    photo: "/team/waseem.avif",
    bio: "Directs European business development, regional partnerships, and international client relations.",
  },
];

export const teamMembers: TeamMember[] = [
  // 1. Engineering & Product Design
  {
    name: "Farooq",
    role: "Senior Full-Stack Engineer",
    department: "Engineering & Product Design",
    photo: "/team/farooq.avif",
  },
  {
    name: "Shebaz",
    role: "Full-Stack Developer",
    department: "Engineering & Product Design",
    photo: "/team/shahbaz.avif",
  },
  {
    name: "Sibtain",
    role: "Lead UI/UX & Product Designer",
    department: "Engineering & Product Design",
    photo: "/team/sibtain.avif",
  },
  {
    name: "Ibrahim",
    role: "Brand & Visual Designer",
    department: "Engineering & Product Design",
    photo: "/team/ibrahim.avif",
  },
  // 2. Growth & Digital Marketing
  {
    name: "Danish",
    role: "Social Media Manager",
    department: "Growth & Digital Marketing",
    photo: "/team/danish.avif",
  },
  {
    name: "Samad",
    role: "Brand & Social Media Executive",
    department: "Growth & Digital Marketing",
    photo: "/team/samad.avif",
  },
  {
    name: "Hasnain",
    role: "Performance & Digital Marketer",
    department: "Growth & Digital Marketing",
    photo: "/team/hasnain.avif",
  },
  // 3. Business Development Team
  {
    name: "Dawood",
    role: "Business Development Executive (BDE)",
    department: "Business Development Team",
    photo: "/team/dawood.avif",
  },
  {
    name: "Ismail",
    role: "Business Development Representative (BDR)",
    department: "Business Development Team",
    photo: "/team/ismail.avif",
  },
  {
    name: "Rizwan",
    role: "Business Development Representative (BDR)",
    department: "Business Development Team",
    photo: "/team/rizwan.avif",
  },
  {
    name: "Ashar",
    role: "Business Development Representative (BDR)",
    department: "Business Development Team",
    photo: "/team/ashar.avif",
  },
];
