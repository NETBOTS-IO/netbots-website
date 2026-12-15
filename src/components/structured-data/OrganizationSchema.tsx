import React from 'react';

export function OrganizationSchema() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NetBots',
    legalName: 'NetBots (SMC-Private) Limited',
    url: 'https://netbots.io',
    logo: 'https://netbots.io/web-app-manifest-512x512.png',
    foundingDate: '2023',
    founders: [
      {
        '@type': 'Person',
        name: 'Syed Saqlain Abbas',
        jobTitle: 'Founder & CEO',
      },
      {
        '@type': 'Person',
        name: 'Karamat Ali Yousufi',
        jobTitle: 'Chief Operating Officer (COO)',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2nd Floor, Shah Plaza, Opp. Pakeeza Bakers, Near Karasmathang Chowk',
      addressLocality: 'Skardu',
      addressRegion: 'Gilgit-Baltistan',
      postalCode: '16100',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+923433757372',
      email: 'info@netbots.io',
      availableLanguage: ['English', 'Urdu'],
    },
    sameAs: [
      'https://www.linkedin.com/company/thenetbots',
      'https://x.com/thenetbots',
      'https://www.facebook.com/TheNetBots/',
      'https://www.instagram.com/netbots_/',
      'https://www.youtube.com/@TheNetBots',
      'https://www.trustpilot.com/review/netbots.io',
      'https://clutch.co/profile/netbots-smc-private',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
