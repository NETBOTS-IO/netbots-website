import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Synapse OS | Hospital Management System & Pharmacy POS | NetBots",
  description:
    "Synapse OS unifies Clinical EMR, Pharmacy POS, Laboratory, Radiology, Billing, HR & Supply Chain into one real-time healthcare ERP with DRAP Form-6 compliance and 19-role RBAC.",
  keywords: [
    "Synapse OS",
    "Hospital Management System Pakistan",
    "Pharmacy POS Pakistan",
    "DRAP Form-6 compliance software",
    "Healthcare ERP NetBots",
  ],
  alternates: { canonical: "https://netbots.io/products/synapse-os" },
  openGraph: {
    title: "Synapse OS - Hospital Management System & Pharmacy POS | NetBots",
    description:
      "30+ integrated clinical & administrative modules, 19-role RBAC, Allergy Hard-Stop, and Online + Offline On-Premise deployment.",
    url: "https://netbots.io/products/synapse-os",
    siteName: "NetBots",
    type: "website",
    images: [
      {
        url: "https://netbots.io/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Synapse OS - Healthcare ERP & Pharmacy POS by NetBots",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Synapse OS - Hospital Management System & Pharmacy POS | NetBots",
    description:
      "One Platform. Every Department. Zero Silos. Built for hospitals & pharmacies across South Asia and the Middle East.",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function SynapseOSLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
