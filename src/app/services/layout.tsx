import { Metadata } from 'next';
import { JsonLd } from '@/components/structured-data/JsonLd';
import { getProfessionalServiceSchema } from '@/lib/schema/schema-helpers';

export const metadata: Metadata = {
  title: 'Web Development, AI Automation & Digital Marketing Services | NetBots Pakistan',
  description: 'From custom web platforms built on Next.js to AI automation workflows and precision digital marketing - NetBots delivers end-to-end technology services for businesses in Pakistan and globally. Get a free audit.',
  keywords: ['full-stack web development agency', 'digital marketing agency Skardu', 'AI-powered software solutions', 'web development Gilgit-Baltistan'],
  alternates: { canonical: 'https://netbots.io/services' },
  openGraph: {
    title: 'Web Development, AI Automation & Digital Marketing Services | NetBots',
    description: 'End-to-end custom software engineering, agentic AI workflows, UI/UX design, DevOps, and growth marketing.',
    url: 'https://netbots.io/services',
    siteName: 'NetBots',
    type: 'website',
    images: [{ url: 'https://netbots.io/og-image.jpg', width: 1200, height: 630, alt: 'NetBots Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development, AI Automation & Digital Marketing Services | NetBots',
    description: 'End-to-end custom software engineering, agentic AI workflows, UI/UX design, DevOps, and growth marketing.',
    creator: '@thenetbots',
    images: ['https://netbots.io/twitter-image.jpg'],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaData = getProfessionalServiceSchema(
    'Enterprise Web Development',
    'Custom software development, scalable web platforms, and MERN stack engineering.',
    'https://netbots.io/services'
  );

  return (
    <>
      <JsonLd data={schemaData} />
      {children}
    </>
  );
}
