import { Metadata } from 'next';

export const revalidate = 3600; // ISR revalidation every hour

export const metadata: Metadata = {
  title: 'Portfolio & Case Studies | NetBots',
  description: 'Explore the high-performance enterprise platforms and agentic AI systems we’ve engineered for clients worldwide.',
  keywords: ['custom software development company', 'web development Gilgit-Baltistan', 'NetBots portfolio'],
  alternates: { canonical: 'https://netbots.io/portfolio' },
  openGraph: {
    title: 'Portfolio & Case Studies | NetBots',
    description: 'Explore the high-performance enterprise platforms and agentic AI systems we have engineered for clients worldwide.',
    url: 'https://netbots.io/portfolio',
    siteName: 'NetBots',
    type: 'website',
    images: [{ url: 'https://netbots.io/og-image.jpg', width: 1200, height: 630, alt: 'NetBots Portfolio and Case Studies' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio & Case Studies | NetBots',
    description: 'Explore high-performance enterprise platforms and agentic AI systems built by NetBots.',
    creator: '@thenetbots',
    images: ['https://netbots.io/twitter-image.jpg'],
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
