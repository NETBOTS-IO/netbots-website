import type { Metadata } from 'next';
import { DM_Mono, DM_Sans, Lexend } from "next/font/google";
import "./globals.css";
import { OrganizationSchema } from '@/components/structured-data/OrganizationSchema';
import { WebSiteSchema } from '@/components/structured-data/WebSiteSchema';
import { Analytics } from '@/components/tracking/Analytics';
import { UTMTracker } from '@/components/tracking/UTMTracker';
import { CookieBanner } from '@/components/consent/CookieBanner';
import { SiteWatermark } from '@/components/site/SiteWatermark';
import { Suspense } from 'react';
import Script from 'next/script';
import { headers } from 'next/headers';

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  subsets: ["latin"],
  display: "swap",
});

// Root layout does NOT set alternates.canonical so child routes never inherit "/" as canonical.
export const metadata: Metadata = {
  metadataBase: new URL('https://netbots.io'),
  // hreflang: single-language English site, explicitly declare for Google
  alternates: {
    languages: {
      'en': 'https://netbots.io',
      'x-default': 'https://netbots.io',
    },
  },
  // Robots policy: Safe default is always indexed for production with rich snippet permissions
  robots: process.env.VERCEL_ENV === 'preview'
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
  title: {
    default: 'Enterprise Web Development, AI Automation & Digital Marketing Agency | NetBots Pakistan',
    template: '%s | NetBots',
  },
  description: 'NetBots architects scalable web platforms, secure AI agents, and high-ROI marketing systems for enterprises. Based in Gilgit-Baltistan, serving clients globally. Book your free audit.',
  manifest: '/site.webmanifest',
  icons: {
    shortcut: '/favicon.ico',
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/web-app-manifest-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/web-app-manifest-512x512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  other: {
    'og:logo': 'https://netbots.io/web-app-manifest-512x512.png',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  // Focused primary keywords only - Google ignores keyword meta since 2009,
  // keeping only a small set of brand + location terms to avoid Bing spam signal.
  keywords: [
    'web development company skardu',
    'AI automation agency Pakistan',
    'digital marketing agency Gilgit-Baltistan',
    'software house skardu',
    'NetBots',
    'net bots smc private limited',
  ],
  openGraph: {
    title: 'Enterprise Web Development, AI Automation & Digital Marketing | NetBots',
    description: 'NetBots architects scalable web platforms, secure AI agents, and high-ROI marketing systems for enterprises. Based in Gilgit-Baltistan, serving clients globally.',
    url: 'https://netbots.io',
    siteName: 'NetBots',
    images: [
      {
        url: 'https://netbots.io/og-image.jpg',
        secureUrl: 'https://netbots.io/og-image.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'NetBots - Custom Software, AI Automation & Growth Marketing',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise Web Development, AI Automation & Digital Marketing | NetBots',
    description: 'NetBots architects scalable web platforms, secure AI agents, and high-ROI marketing systems for enterprises.',
    images: ['https://netbots.io/twitter-image.jpg'],
    creator: '@thenetbots',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get('x-nonce') || '';

  return (
    <html lang="en" className={`${dmSans.variable} ${lexend.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://scripts.clarity.ms" />
        <link rel="preconnect" href="https://www.clarity.ms" />
        <link rel="alternate" href="https://netbots.io" hrefLang="en-US" />
      </head>
      <body style={{ minHeight: '100vh', WebkitFontSmoothing: 'antialiased' }}>
        <Script id="clarity-script" strategy="afterInteractive" nonce={nonce}>
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xke511l3gu");
          `}
        </Script>
        <OrganizationSchema />
        <WebSiteSchema />
        <Suspense fallback={null}>
          <Analytics nonce={nonce} />
        </Suspense>
        <Suspense fallback={null}>
          <UTMTracker />
        </Suspense>
        {children}
        <SiteWatermark />
        <CookieBanner />
      </body>
    </html>
  );
}
