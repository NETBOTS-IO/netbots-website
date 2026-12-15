import { BRANCH_ADDRESS, COMPANY_NAME, COMPANY_LEGAL_NAME, COMPANY_DESCRIPTION, OFFICE_ADDRESS, TECH_STACK, SERVICES, PRODUCTS } from '@/lib/constants/services';
import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    organization: {
      name: COMPANY_NAME,
      legalName: COMPANY_LEGAL_NAME,
      description: COMPANY_DESCRIPTION,
      url: 'https://netbots.io',
      email: 'info@netbots.io',
      telephone: '+923433757372',
      leadership: [
        { name: 'Syed Saqlain Abbas', role: 'Founder & CEO' },
      ],
      headOffice: OFFICE_ADDRESS,
      branchOffice: BRANCH_ADDRESS,
    },
    services: SERVICES.map(s => ({
      ...s,
      url: `https://netbots.io/services/${s.id}`,
    })),
    technologyStack: TECH_STACK,
    products: PRODUCTS,
  };

  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
