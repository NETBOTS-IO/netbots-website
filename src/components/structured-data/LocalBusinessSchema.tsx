import React from 'react';

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'NetBots (SMC-Private) Limited',
    image: 'https://netbots.io/og-image.jpg',
    logo: 'https://netbots.io/web-app-manifest-512x512.png',
    '@id': 'https://netbots.io',
    url: 'https://netbots.io',
    telephone: '+923433757372',
    email: 'info@netbots.io',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2nd Floor, Shah Plaza, Opp. Pakeeza Bakers, Near Karasmathang Chowk',
      addressLocality: 'Skardu',
      addressRegion: 'Gilgit-Baltistan',
      postalCode: '16100',
      addressCountry: 'PK',
    },
    location: [
      {
        '@type': 'Place',
        name: 'NetBots Head Office - Skardu',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '2nd Floor, Shah Plaza, Opp. Pakeeza Bakers, Near Karasmathang Chowk',
          addressLocality: 'Skardu',
          addressRegion: 'Gilgit-Baltistan',
          postalCode: '16100',
          addressCountry: 'PK',
        },
      },
      {
        '@type': 'Place',
        name: 'NetBots Regional Branch - Rawalpindi',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Basement, Opp. Shah Plaza, Souq e Idrees Market, Murree Rd',
          addressLocality: 'Rawalpindi',
          addressRegion: 'Punjab',
          addressCountry: 'PK',
        },
      },
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 35.3023,
      longitude: 75.6416,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:00',
      closes: '18:00',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
