import { media } from "./media";

export const caseStudies = [
  {
    id: "accounta",
    industry: "Finance & Operations",
    client: "SME Finance Client",
    title: "Automating financial reconciliation for growing SMEs with Accounta",
    summary:
      "Built a comprehensive financial intelligence platform that reduced monthly close time and eliminated manual data entry across multi-currency operations.",
    challenge:
      "Manual reconciliation processes consuming 40+ hours per month, with multi-currency reporting errors and delayed month-end closes.",
    built:
      "Built Accounta, a full financial intelligence SaaS platform with automated reconciliation, multi-currency reporting, tax compliance modules, and predictive cash flow analytics.",
    outcome:
      "Reduced monthly close time significantly. Eliminated manual data entry errors across multi-currency operations.",
    tags: ["SaaS", "Finance", "Automation", "MERN Stack"],
    image: media.caseFinance,
    imageAlt: "Finance dashboard open on a laptop beside printed ledgers",
  },
  {
    id: "hotel-sync",
    industry: "Hospitality & Tourism",
    client: "Regional Hotel Group",
    title: "Unifying hotel operations into a single command center with Hotel Sync",
    summary:
      "Designed a responsive dashboard unifying front desk, housekeeping, and global booking engines for hotels and regional tourism boards.",
    challenge:
      "Disconnected systems for front desk, housekeeping, and booking channels leading to double-bookings and guest complaints.",
    built:
      "Designed Hotel Sync, a unified dashboard integrating front desk, housekeeping, and global booking engines with real-time synchronization.",
    outcome: "Zero double-bookings since deployment. Staff efficiency improved across all departments.",
    tags: ["Dashboard", "Integration", "Real-Time", "Next.js"],
    image: media.caseHotel,
    imageAlt: "Mountain hotel reception with a booking dashboard on a tablet",
  },
  {
    id: "e-pharma",
    industry: "Healthcare & Pharmacy",
    client: "Synapse OS / Multi-Branch Clinic & Pharmacy Network",
    title: "Unifying clinical EMR and pharmacy POS to cut prescription errors by 94% with Synapse OS",
    summary:
      "Deployed a 30+ module hospital and pharmacy ERP with allergy enforcement, batch-level expiry tracking, and automated supplier restocking across web and on-premise terminals.",
    challenge:
      "Disconnected clinical records and pharmacy shelves caused manual re-entry, undetected drug-allergy contraindications, expired stock on counters, and frequent emergency stock-outs.",
    built:
      "Engineered Synapse OS (E-Pharma + Clinical EMR), combining 19-role RBAC permissions, automated allergy alerts at dispensing time, batch/expiry traceability, and supplier purchase automation.",
    outcome:
      "Reduced dispensing and reconciliation errors by 94%, eliminated expired shelf shrinkage, and cut medication stock-outs across 12+ clinical departments.",
    tags: ["Healthcare", "Synapse OS", "Compliance", "Security"],
    image: media.casePharma,
    imageAlt: "Pharmacist scanning a medicine box at a Synapse OS point-of-sale terminal",
  },
];
