import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | NetBots",
  description:
    "How Net Bots (SMC-Private) Limited collects, protects, and governs personal data and local-first AI workflows.",
  alternates: { canonical: "https://netbots.io/privacy" },
  openGraph: {
    title: "Privacy Policy | NetBots",
    description: "Data sovereignty, local-first AI processing, and security standards at NetBots.",
    url: "https://netbots.io/privacy",
    siteName: "NetBots",
    type: "website",
    images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | NetBots",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
