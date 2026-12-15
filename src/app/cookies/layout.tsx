import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | NetBots",
  description:
    "Details on essential, analytics, and marketing cookies used across NetBots websites and consent controls.",
  alternates: { canonical: "https://netbots.io/cookies" },
  openGraph: {
    title: "Cookie Policy | NetBots",
    description: "How NetBots uses cookies and how to manage your privacy preferences.",
    url: "https://netbots.io/cookies",
    siteName: "NetBots",
    type: "website",
    images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy | NetBots",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
