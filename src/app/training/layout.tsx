import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering, AI & Growth Training Academy | NetBots",
  description:
    "Hands-on cohorts in AI engineering, Full-Stack Next.js, Cloud Architecture, UI/UX Design, and Digital Marketing led by practicing NetBots engineers in Skardu & online.",
  alternates: { canonical: "https://netbots.io/training" },
  openGraph: {
    title: "NetBots Engineering & AI Training Programs",
    description:
      "Production-focused cohorts and corporate workshops in Full-Stack Web, AI, DevOps, and Growth Marketing.",
    url: "https://netbots.io/training",
    siteName: "NetBots",
    type: "website",
    images: [{ url: "https://netbots.io/og-image.jpg", width: 1200, height: 630, alt: "NetBots Training Academy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NetBots Engineering & AI Training Programs",
    description: "Hands-on cohorts led by practicing software architects in Skardu & online.",
    images: ["https://netbots.io/twitter-image.jpg"],
  },
};

export default function TrainingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
