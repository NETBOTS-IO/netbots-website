import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products & Platforms - HotelSync, Synapse OS, Accounta | NetBots",
  description:
    "Explore NetBots' proprietary enterprise platforms: HotelSync offline-first PMS, Synapse OS Healthcare ERP & Pharmacy POS, Accounta financial intelligence, and G-Map Scraper.",
  alternates: { canonical: "https://netbots.io/products" },
  openGraph: {
    title: "Enterprise Products & Platforms | NetBots",
    description:
      "Purpose-built desktop and SaaS platforms for hospitality, healthcare, and enterprise finance engineered by NetBots.",
    url: "https://netbots.io/products",
    siteName: "NetBots",
    type: "website",
    images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630, alt: "NetBots Products" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Products & Platforms | NetBots",
    description:
      "Purpose-built desktop and SaaS platforms for hospitality, healthcare, and enterprise finance.",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
