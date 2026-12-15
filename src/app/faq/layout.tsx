import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ - Web Development, AI Integration & Process | NetBots",
  description:
    "Answers to common questions about NetBots' enterprise web development, local-first AI deployment, digital marketing, project timelines, and support.",
  alternates: { canonical: "https://netbots.io/faq" },
  openGraph: {
    title: "Frequently Asked Questions | NetBots",
    description:
      "Everything you need to know about partnering with NetBots for custom software, AI automation, and growth marketing.",
    url: "https://netbots.io/faq",
    siteName: "NetBots",
    type: "website",
    images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630, alt: "NetBots FAQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | NetBots",
    description: "Answers on custom software architecture, AI agents, timelines, and security.",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
