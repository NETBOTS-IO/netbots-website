import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers | Join NetBots',
  description: 'Join NetBots in Skardu and Rawalpindi, Pakistan. We are hiring Next.js developers, AI Engineers, and SEO professionals. Build high-performance applications with us.',
  keywords: ['careers NetBots', 'jobs in Skardu', 'software developer jobs Gilgit-Baltistan'],
  alternates: { canonical: 'https://netbots.io/careers' },
  openGraph: {
    title: 'Careers | Join NetBots',
    description: 'Join NetBots in Skardu and Rawalpindi, Pakistan. We are hiring Next.js developers, AI Engineers, and SEO professionals.',
    url: 'https://netbots.io/careers',
    siteName: 'NetBots',
    type: 'website',
    images: [{ url: 'https://netbots.io/og-image.jpg', width: 1200, height: 630, alt: 'Careers at NetBots' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers | Join NetBots',
    description: 'Join NetBots in Skardu and Rawalpindi. Hiring Next.js developers, AI Engineers, and SEO professionals.',
    creator: '@thenetbots',
    images: ['https://netbots.io/twitter-image.jpg'],
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
