import { servicesData } from "@/content/servicesData";
import { company, products as siteProducts, techStack } from "@/content/site";

export const COMPANY_NAME = company.name;
export const COMPANY_LEGAL_NAME = company.legalName;
export const COMPANY_DESCRIPTION = company.tagline;
export const OFFICE_ADDRESS = `${company.address}, Pakistan`;
export const BRANCH_ADDRESS = `${company.branchAddress}, Pakistan`;

export const TECH_STACK = techStack.flatMap((group) =>
  group.items.map((item) => item.name),
);

export const SERVICES = servicesData.map((s) => ({
  id: s.slug,
  number: s.number,
  name: s.title,
  badge: s.badge,
  description: s.summary,
  idealFor: s.idealFor,
  overviewBullets: s.overviewBullets,
  capabilities: s.capabilities,
  process: s.process,
  impactPoints: s.impactPoints,
  tools: s.tools,
  faqs: s.faqs,
}));

export const PRODUCTS = siteProducts.map((p) => ({
  id: p.id,
  name: p.name,
  tagline: p.tagline,
  description: p.description,
  target: p.target,
  url: p.link ? `https://netbots.io${p.link.href}` : `https://netbots.io/products#${p.id}`,
}));
