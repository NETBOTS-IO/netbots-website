import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Your Free Architecture Audit | NetBots',
  description:
    'Schedule a live technical architecture & project discovery scoping session with NetBots engineers. Pick a date and time directly on our calendar.',
  alternates: { canonical: 'https://netbots.io/audit' },
  openGraph: {
    title: 'Book Your Free Architecture Audit | NetBots',
    description:
      'Schedule a live technical architecture & project discovery scoping session with NetBots engineers.',
    url: 'https://netbots.io/audit',
    siteName: 'NetBots',
    type: 'website',
    images: [
      {
        url: 'https://netbots.io/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Book Your Free Architecture Audit - NetBots',
      },
    ],
  },
};

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
