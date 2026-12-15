import { Metadata } from 'next';
import { JsonLd } from '@/components/structured-data/JsonLd';
import { getLocalBusinessSchema } from '@/lib/schema/schema-helpers';

export const metadata: Metadata = {
  title: 'Contact NetBots | AI & Web Development Skardu & Rawalpindi',
  description: 'Get in touch with NetBots in Skardu and Rawalpindi for custom software development, SEO, and AI solutions.',
  keywords: ['contact NetBots', 'web development Gilgit-Baltistan', 'SEO and digital marketing services'],
  alternates: { canonical: 'https://netbots.io/contact' },
  openGraph: {
    title: 'Contact NetBots | AI & Web Development',
    description: 'Get in touch with NetBots in Skardu and Rawalpindi for custom software development, SEO, and AI solutions.',
    url: 'https://netbots.io/contact',
    siteName: 'NetBots',
    type: 'website',
    images: [{ url: 'https://netbots.io/og-image.jpg', width: 1200, height: 630, alt: 'Contact NetBots' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact NetBots | AI & Web Development',
    description: 'Get in touch with NetBots for custom software development, SEO, and AI automation solutions.',
    creator: '@thenetbots',
    images: ['https://netbots.io/twitter-image.jpg'],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaData = getLocalBusinessSchema();

  return (
    <>
      <JsonLd data={schemaData} />
      {children}
    </>
  );
}
