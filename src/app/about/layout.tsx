import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About NetBots | Leading Software & AI Agency in Pakistan',
  description: 'Learn about TheNetBots, a premier custom software and AI automation agency based in Skardu, Gilgit-Baltistan. We engineer enterprise-grade digital platforms.',
  keywords: ['IT company Skardu Pakistan', 'custom software development company', 'NetBots Gilgit-Baltistan', 'AI automation agency Pakistan'],
  alternates: { canonical: 'https://netbots.io/about' },
  openGraph: {
    title: 'About NetBots | Leading Software & AI Agency in Pakistan',
    description: 'Learn about NetBots, a premier custom software and AI automation agency based in Skardu, Gilgit-Baltistan. Meet our leadership team.',
    url: 'https://netbots.io/about',
    siteName: 'NetBots',
    type: 'website',
    images: [
      {
        url: 'https://netbots.io/og-image.jpg',
        secureUrl: 'https://netbots.io/og-image.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'NetBots - Leadership & Engineering Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About NetBots | Leading Software & AI Agency in Pakistan',
    description: 'Learn about NetBots, a premier custom software and AI automation agency based in Skardu, Gilgit-Baltistan.',
    images: ['https://netbots.io/twitter-image.jpg'],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
