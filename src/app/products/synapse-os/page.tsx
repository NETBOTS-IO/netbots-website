import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Check,
  ClipboardCheck,
  CreditCard,
  Database,
  FileCheck2,
  FlaskConical,
  Globe,
  HeartPulse,
  Layers,
  Lock,
  MessageCircle,
  Minus,
  Monitor,
  Package,
  Pill,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Zap,
} from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CtaBand, Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { FAQPageSchema } from "@/components/structured-data/FAQPageSchema";
import { SoftwareApplicationSchema } from "@/components/structured-data/SoftwareApplicationSchema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const stats = [
  { value: "30+", label: "Integrated Modules" },
  { value: "19", label: "User Roles (RBAC)" },
  { value: "54", label: "Data Models" },
  { value: "5", label: "Platforms Supported" },
];

const beforeAfter = {
  before: [
    {
      title: "Fragmented Systems",
      desc: "Billing, OPD, pharmacy, and lab run on separate tools; data re-entered manually between departments.",
    },
    {
      title: "Invisible Bed Status",
      desc: "Bed availability tracked in physical registers, causing duplicate admissions and occupancy blind spots.",
    },
    {
      title: "No Allergy Enforcement",
      desc: "Pharmacist has no visibility into patient allergies; drug contraindications discovered only after dispensing.",
    },
    {
      title: "Paper-Based Lab Reports",
      desc: "Results printed and physically delivered, causing turnaround delays and missed panic values.",
    },
    {
      title: "Revenue Leakage",
      desc: "Clinical charges manually transferred to billin, ervices rendered but never invoiced.",
    },
    {
      title: "Shared Admin Accounts",
      desc: "All staff share one login with zero accountability, no audit trail, and no regulatory compliance.",
    },
  ],
  after: [
    {
      title: "Unified Single Platform",
      desc: "Every departmen, linical, financial, and supply chai, onnected in one real-time system under one login.",
    },
    {
      title: "Live Bed Matrix",
      desc: "Color-coded ward grid (Red/Yellow/Green) visible to all clinical staff in real time with zero duplicate admissions.",
    },
    {
      title: "Hard-Stop Allergy Protection",
      desc: "System blocks unsafe prescriptions at the point of entry; overrides require audited clinical justification.",
    },
    {
      title: "Digital Panic Value Alerts",
      desc: "Critical lab results trigger instant digital alerts to ordering clinician, ero paper, zero delays.",
    },
    {
      title: "Automatic Revenue Capture",
      desc: "Every clinical event generates a traceable billing entry instantl, liminating revenue leakage.",
    },
    {
      title: "19-Role Audit Trail",
      desc: "Every user has a unique role and every action is logged with timestamp and branch scope for full compliance.",
    },
  ],
};

const workspaces = [
  {
    icon: Activity,
    title: "Clinical EMR, OPD & IPD",
    desc: "Connected patient lifecycle from CNIC registration & MRN issuance to OPD consultation queues, allergy-safe e-prescriptions, IPD ward rounds, OT schedules, and discharge summaries.",
  },
  {
    icon: Pill,
    title: "High-Speed Pharmacy POS",
    desc: "Barcode-enabled dispensing with FEFO batch selection, real-time Allergy Hard-Stop contraindication checks, and automatic DRAP Form-6 narcotics register entries.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory, Radiology & Blood Bank",
    desc: "Complete LIS with specimen barcode tracking, panic alerts, RIS/PACS radiology worklists, and ABO/Rh blood bag inventory with donor registry and cross-match protocols.",
  },
  {
    icon: FileCheck2,
    title: "Unified Billing & Panel Claims",
    desc: "Consolidated OPD + IPD + Pharmacy invoicing with split-payment support, discount authorization, TPA pre-authorization, and insurance panel claim lifecycle tracking.",
  },
  {
    icon: Database,
    title: "HR, Biomedical Assets & Supply Chain",
    desc: "Staff directory with PMC license tracking, biomedical preventive maintenance logs, JCI incident reporting, waste disposal logs, and multi-branch supply chain management.",
  },
  {
    icon: Lock,
    title: "19-Role × 58-Feature RBAC Governance",
    desc: "Every user sees an interface filtered to their exact role and branch. Super Admins govern multi-branch tenants with immutable audit logs on every endpoint.",
  },
];

const deepCapabilities = [
  {
    icon: HeartPulse,
    title: "Allergy Hard-Stop",
    desc: "Real-time drug-allergy contraindication check blocks unsafe prescriptions unless overridden with mandatory audited justification.",
  },
  {
    icon: Layers,
    title: "Multi-Tenant Branch Isolation",
    desc: "Every branch operates in an isolated data scop, nventories, billing, and patient records never cross tenants.",
  },
  {
    icon: ShieldCheck,
    title: "19-Role RBAC Governance",
    desc: "19-role × 58-feature permission matrix governs every API endpoint and UI action with Super Admin structural bypass.",
  },
  {
    icon: ClipboardCheck,
    title: "DRAP Form-6 Narcotics",
    desc: "Every controlled substance sale logs prescriber license, patient CNIC, drug batch number, and dispensing pharmacist.",
  },
  {
    icon: Activity,
    title: "Immutable Audit Trail",
    desc: "Tamper-evident AuditLog records logins, deletions, price overrides, and narcotics dispensing with user ID and timestamp.",
  },
  {
    icon: Zap,
    title: "Real-Time ER Triage Board",
    desc: "ESI 3-level triage classification (Red/Yellow/Green) with fast-track MRN issuance for Level-1 resuscitation cases.",
  },
  {
    icon: BarChart3,
    title: "Analytics Command Center",
    desc: "Live dashboards for OPD flow, IPD bed occupancy, departmental revenue, and inventory consumption across branches.",
  },
  {
    icon: Package,
    title: "FEFO Inventory Intelligence",
    desc: "First-Expired-First-Out batch selection automatically deducts soonest-to-expire stock with proactive expiry alerts.",
  },
  {
    icon: Monitor,
    title: "Cross-Platform, One Codebase",
    desc: "Deploy on Web, Windows, macOS, Android, and iOS from one produc, ith offline on-premise parity.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory Information System",
    desc: "Specimen barcode tracking, reference range verification, panic value alerts, and pathologist digital sign-off.",
  },
  {
    icon: CreditCard,
    title: "Unified Revenue Cycle",
    desc: "OPD visits, IPD days, lab tests, and pharmacy dispensing auto-generate traceable billing entries with TPA support.",
  },
  {
    icon: UserCheck,
    title: "Patient Self-Service Portal",
    desc: "Patients log in to view lab reports, download prescriptions, and manage appointment, educing front-desk load.",
  },
];

const roles = [
  "Doctor / Consultant (EMR, OPD, IPD, OT)",
  "Pharmacy Manager / Dispenser (POS, FEFO, DRAP)",
  "Pathology Lab Technician (Specimen & Panic Alerts)",
  "Radiology / RIS-PACS Specialist",
  "Cashier & Billing Desk (Unified OPD/IPD/Rx)",
  "Insurance & Panel Claims Officer (TPA)",
  "Front Desk & Reception (CNIC & MRN)",
  "Blood Bank Officer (ABO/Rh Cross-Match)",
  "Dietary & Nutrition Planner (EMR Allergy-Linked)",
  "Housekeeping & Ambulance Dispatch",
  "Super Admin (Multi-Branch Governance)",
  "Patient Self-Service Portal",
];

const comparisonRows = [
  { feature: "Clinical EMR + OPD + IPD", synapse: "✓", hos: "✓", epic: "✓", gen: "✗" },
  { feature: "Pharmacy POS with Barcode", synapse: "✓", hos: "Partial", epic: "✓", gen: "Partial" },
  { feature: "DRAP Form-6 Narcotics", synapse: "✓", hos: "✗", epic: "✗", gen: "✗" },
  { feature: "Drug-Allergy Hard-Stop", synapse: "✓", hos: "✗", epic: "✓", gen: "✗" },
  { feature: "19-Role RBAC (per endpoint)", synapse: "✓", hos: "Basic", epic: "✓", gen: "✗" },
  { feature: "Multi-Tenant Branch Isolation", synapse: "✓", hos: "✗", epic: "✓", gen: "✗" },
  { feature: "Offline / On-Premise Mode", synapse: "✓", hos: "✗", epic: "✗", gen: "Some" },
  { feature: "Web + Desktop + Mobile (1 codebase)", synapse: "✓", hos: "✗", epic: "Partial", gen: "✗" },
  { feature: "Immutable Audit Trail", synapse: "✓", hos: "Partial", epic: "✓", gen: "✗" },
  { feature: "FEFO Batch Inventory", synapse: "✓", hos: "✗", epic: "✓", gen: "✗" },
  { feature: "PKR Pricing + Local Support", synapse: "✓", hos: "✓", epic: "✗", gen: "Some" },
];

const faqs = [
  {
    q: "Is Synapse OS suitable for small clinics and large hospitals?",
    a: "Yes. Synapse OS scales from a single-doctor clinic to a 300-bed multi-specialty hospital. The modular architecture lets you activate only the workspaces you need.",
  },
  {
    q: "Does it work offline without internet?",
    a: "Yes. Synapse OS operates in both cloud/SaaS mode and on-premise mode with full feature parit, uilt specifically for facilities in low-connectivity regions like Gilgit-Baltistan.",
  },
  {
    q: "Which platforms does it support?",
    a: "Synapse OS runs natively on Web, Windows Desktop, macOS Desktop, Android Mobile, and iOS Mobile from one shared codebase. One subscription covers all five platforms.",
  },
  {
    q: "How does multi-tenant isolation work?",
    a: "Each hospital branch operates as an isolated tenant. Patient records, inventories, billing, and user accounts are scoped strictly to their branch, with Super Admin HQ reporting.",
  },
  {
    q: "Is it DRAP / narcotics compliant?",
    a: "Yes. Synapse OS automatically generates DRAP Form-6 narcotics compliance records capturing prescriber license, patient CNIC, drug batch number, quantity, and dispensing pharmacist.",
  },
  {
    q: "How does role-based access control work?",
    a: "A 19-role × 58-feature RBAC matrix governs every API endpoint and UI element simultaneously, with HttpOnly cookie authentication and immutable audit logging.",
  },
  {
    q: "Can it integrate with insurance panels and TPA?",
    a: "Yes. The Insurance & TPA module supports pre-authorization request logging, claim lifecycle tracking, and TPA panel split billing.",
  },
];

export default function SynapseOSPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io" },
          { name: "Products", item: "https://netbots.io/products" },
          { name: "Synapse OS", item: "https://netbots.io/products/synapse-os" },
        ]}
      />
      <FAQPageSchema faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
      <SoftwareApplicationSchema
        name="Synapse OS"
        description="Unified Hospital and Clinic ERP with 30+ modules, 19-role RBAC, clinical EMR, pharmacy POS, laboratory, radiology, billing, and offline on-premise or cloud deployment."
        applicationCategory="HealthApplication"
        operatingSystem="Web, Windows, macOS, Android, iOS"
        url="https://netbots.io/products/synapse-os"
        imageUrl="https://netbots.io/og-image.jpg"
      />
      <Header />

      <main>
        <PageHero
          eyebrow="Pakistan's #1 Hospital & Clinic ERP"
          title="One Platform. Every Department."
          accent="Zero Silos."
        >
          <p>
            Synapse OS unifies Clinical EMR, Pharmacy POS, Laboratory, Radiology, Billing, HR &amp;
            Supply Chain into a single real-time platfor, overned by a 19-role permission system and
            designed for hospitals that cannot afford disconnected tools.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
            {["Web", "Windows", "macOS", "Android", "iOS"].map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-border bg-ink-raised/60 px-3 py-1"
              >
                {p === "Web" ? <Globe className="size-3 text-brand" /> : <Smartphone className="size-3 text-brand" />}
                {p}
              </span>
            ))}
            <span className="rounded-full bg-brand/20 px-3 py-1 text-brand">Cloud + Offline On-Premise</span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className={btn.light}>
              Book Free Hospital Demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="https://wa.me/923475484803?text=Hi%20NetBots%2C%20I%20would%20like%20to%20book%20a%20Synapse%20OS%20demo."
              target="_blank"
              rel="noopener noreferrer"
              className={btn.outline}
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp Sales
            </a>
          </div>
        </PageHero>

        {/* Stats Strip */}
        <section className={cn(container, "py-10 sm:py-14")}>
          <dl className="grid grid-cols-2 gap-6 rounded-3xl bg-surface p-7 sm:p-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="eyebrow text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-2 font-display text-4xl font-medium text-foreground sm:text-5xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Before vs After */}
        <section className={cn(container, "pb-14 sm:pb-20")}>
          <Eyebrow>Why Hospitals Switch</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
            The Hidden Cost of Fragmented Systems
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
              <p className="eyebrow text-xs text-destructive">Before Synapse OS</p>
              <h3 className="mt-2 text-2xl font-medium">Disconnected Operations</h3>
              <ul className="mt-6 space-y-4">
                {beforeAfter.before.map((item) => (
                  <li key={item.title} className="flex gap-3 text-sm">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <Minus className="size-3" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="mt-0.5 text-muted-foreground">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-ink p-7 text-ink-foreground shadow-card sm:p-9">
              <p className="eyebrow text-xs text-brand">With Synapse OS</p>
              <h3 className="mt-2 text-2xl font-medium">Unified Real-Time Control</h3>
              <ul className="mt-6 space-y-4">
                {beforeAfter.after.map((item) => (
                  <li key={item.title} className="flex gap-3 text-sm">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-medium text-ink-foreground">{item.title}</p>
                      <p className="mt-0.5 text-ink-muted">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6 Workspaces */}
        <section className="px-2 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <div className={cn(container, "py-16 sm:py-24")}>
              <p className="eyebrow text-brand">Workspaces &amp; Modules</p>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
                30+ Verified Modules in One Unified ERP
              </h2>
              <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {workspaces.map((ws) => {
                  const Icon = ws.icon;
                  return (
                    <li
                      key={ws.title}
                      className="flex flex-col rounded-2xl border border-ink-border bg-ink-raised/60 p-7"
                    >
                      <span className="flex size-12 items-center justify-center rounded-xl bg-ink text-brand">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 text-xl font-medium">{ws.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{ws.desc}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* 12 Clinical & Security Capabilities */}
        <section className={cn(container, "py-16 sm:py-24")}>
          <Eyebrow>Architecture &amp; Compliance</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
            Security &amp; Clinical Safety Built at the Core
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {deepCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <li key={cap.title} className="rounded-3xl bg-surface p-7">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-medium">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cap.desc}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 19-Role Adaptive Workspaces */}
        <section className="px-2 sm:px-4">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, "py-14 sm:py-20")}>
              <Eyebrow>19-Role Adaptive Interface</Eyebrow>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl">
                Every Staff Member Sees Exactly What They Need
              </h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {roles.map((r) => (
                  <li
                    key={r}
                    className="flex items-center gap-2.5 rounded-2xl bg-card px-4 py-3.5 text-sm font-medium shadow-xs"
                  >
                    <Check className="size-4 shrink-0 text-brand-strong" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Competitor Comparison */}
        <section className={cn(container, "py-14 sm:py-20")}>
          <Eyebrow>Competitive Positioning</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl">
            Enterprise Depth. Regional Pricing.
          </h2>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-border bg-card shadow-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-4">Capability</th>
                  <th className="p-4 text-brand-strong">Synapse OS</th>
                  <th className="p-4">HospitalOS</th>
                  <th className="p-4">Epic / Cerner</th>
                  <th className="p-4">Generic POS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonRows.map((r) => (
                  <tr key={r.feature}>
                    <td className="p-4 font-medium text-foreground">{r.feature}</td>
                    <td className="p-4 font-semibold text-brand-strong">{r.synapse}</td>
                    <td className="p-4 text-muted-foreground">{r.hos}</td>
                    <td className="p-4 text-muted-foreground">{r.epic}</td>
                    <td className="p-4 text-muted-foreground">{r.gen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className={cn(container, "max-w-4xl pb-14 sm:pb-20")}>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl">Common Questions, Answered</h2>
          <Accordion type="single" collapsible className="mt-8 rounded-2xl bg-surface px-6">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="py-5 text-left font-display text-lg font-normal">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <CtaBand
          title="See Synapse OS Running Your Hospital"
          text="Book a free personalized demo tailored to your clinic, pharmacy, or multi-branch hospital."
        />
      </main>

      <Footer />
    </div>
  );
}
