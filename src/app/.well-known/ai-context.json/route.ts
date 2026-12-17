import { NextResponse } from "next/server";
import {
  BRANCH_ADDRESS,
  COMPANY_DESCRIPTION,
  COMPANY_LEGAL_NAME,
  COMPANY_NAME,
  OFFICE_ADDRESS,
  PRODUCTS,
  SERVICES,
  TECH_STACK,
} from "@/lib/constants/services";

export const revalidate = 3600;

export async function GET() {
  const data = {
    organization: {
      name: COMPANY_NAME,
      legalName: COMPANY_LEGAL_NAME,
      description: COMPANY_DESCRIPTION,
      url: "https://netbots.io",
      email: "info@netbots.io",
      telephone: "+923433757372",
      ratings: {
        trustpilot: { rating: 3.8, maxRating: 5, url: "https://www.trustpilot.com/review/netbots.io" },
        google: { rating: 5.0, reviewCount: 5, url: "https://share.google/gaaUuXSdFdCxJhEj1" },
        clutch: { verified: true, url: "https://clutch.co/profile/netbots-smc-private" },
      },
      leadership: [
        { name: "Syed Saqlain Abbas", role: "Founder & Chief Executive Officer (CEO)" },
        { name: "Karamat Ali Yousufi", role: "Chief Operating Officer (COO)" },
      ],
      headOffice: OFFICE_ADDRESS,
      branchOffice: BRANCH_ADDRESS,
    },
    services: SERVICES.map((s) => ({
      id: s.id,
      number: s.number,
      name: s.name,
      badge: s.badge,
      description: s.description,
      idealFor: s.idealFor,
      overviewBullets: s.overviewBullets,
      capabilities: s.capabilities,
      process: s.process,
      impactPoints: s.impactPoints,
      tools: s.tools,
      faqs: s.faqs,
      url: `https://netbots.io/services/${s.id}`,
    })),
    technologyStack: TECH_STACK,
    products: PRODUCTS,
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
    },
  });
}
