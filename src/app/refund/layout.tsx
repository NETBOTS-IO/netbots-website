import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | NetBots",
  description:
    "Refund and cancellation terms for custom software engineering milestones and SaaS platform subscriptions at NetBots.",
  alternates: { canonical: "https://netbots.io/refund" },
  openGraph: {
    title: "Refund & Cancellation Policy | NetBots",
    description: "Milestone deposits, SaaS cancellation terms, and dispute resolution at NetBots.",
    url: "https://netbots.io/refund",
    siteName: "NetBots",
    type: "website",
    images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund & Cancellation Policy | NetBots",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function RefundLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
