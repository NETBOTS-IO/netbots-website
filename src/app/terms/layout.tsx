import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | NetBots",
  description:
    "Terms and conditions governing software engineering services, SaaS platforms, intellectual property, and client engagements with NetBots.",
  alternates: { canonical: "https://netbots.io/terms" },
  openGraph: {
    title: "Terms & Conditions | NetBots",
    description: "Service scope, intellectual property, and governing law for NetBots.",
    url: "https://netbots.io/terms",
    siteName: "NetBots",
    type: "website",
    images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | NetBots",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
