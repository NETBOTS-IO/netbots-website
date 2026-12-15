import { COMPANY_LEGAL_NAME, COMPANY_NAME, OFFICE_ADDRESS } from "../constants/services";

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY_NAME,
    legalName: COMPANY_LEGAL_NAME,
    url: 'https://netbots.io',
    logo: 'https://netbots.io/web-app-manifest-512x512.png',
    image: 'https://netbots.io/og-image.jpg',
    address: {
      '@type': 'PostalAddress',
      streetAddress: OFFICE_ADDRESS,
      addressLocality: 'Skardu',
      addressRegion: 'Gilgit-Baltistan',
      postalCode: '16100',
      addressCountry: 'PK',
    },
    telephone: '+923433757372',
    email: 'info@netbots.io',
    areaServed: ['Skardu', 'Rawalpindi', 'Gilgit-Baltistan', 'Pakistan', 'Global'],
  };
}

export function getProfessionalServiceSchema(serviceName: string, serviceDescription: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: serviceName,
    description: serviceDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: COMPANY_NAME,
      telephone: '+923433757372',
      email: 'info@netbots.io',
      address: {
        '@type': 'PostalAddress',
        streetAddress: OFFICE_ADDRESS,
        addressLocality: 'Skardu',
        addressRegion: 'Gilgit-Baltistan',
        postalCode: '16100',
        addressCountry: 'PK',
      }
    },
    url: url
  };
}

export function getBreadcrumbSchema(items: { name: string, url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@id': item.url,
        name: item.name
      }
    }))
  };
}
