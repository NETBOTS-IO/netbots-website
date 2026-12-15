import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero, container } from "@/components/site/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sitemap | NetBots",
  description:
    "Complete directory of all pages on the NetBots website - services, products, blog, training, and legal pages.",
  alternates: { canonical: "https://netbots.io/sitemap" },
  robots: { index: true, follow: true },
};

const sitemapSections = [
  {
    title: "Main Navigation",
    links: [
      { name: "Home", url: "/" },
      { name: "About Us", url: "/about" },
      { name: "Services", url: "/services" },
      { name: "Products", url: "/products" },
      { name: "Portfolio & Case Studies", url: "/portfolio" },
      { name: "Engineering Blog", url: "/blog" },
      { name: "Careers", url: "/careers" },
      { name: "Contact", url: "/contact" },
      { name: "FAQ", url: "/faq" },
    ],
  },
  {
    title: "Core Services",
    links: [
      { name: "Enterprise Web Architecture", url: "/services/software-dev" },
      { name: "Applied AI & Automation", url: "/services/ai-automation" },
      { name: "UI/UX & Product Design", url: "/services/ui-ux" },
      { name: "Strategic Digital Marketing", url: "/services/marketing" },
      { name: "Secure Infrastructure & DevOps", url: "/services/devops" },
    ],
  },
  {
    title: "Products & Platforms",
    links: [
      { name: "HotelSync PMS", url: "/products/hotel-sync" },
      { name: "Synapse OS (Healthcare ERP)", url: "/products/synapse-os" },
      { name: "Accounta (Financial Intelligence)", url: "/products#accounta" },
      { name: "G-Map Scraper (Lead Generation)", url: "/products#gmap-scraper" },
      { name: "HotelSync Privacy Policy", url: "/products/hotel-sync/privacy" },
      { name: "HotelSync Terms of Service", url: "/products/hotel-sync/terms" },
    ],
  },
  {
    title: "Training & Legal",
    links: [
      { name: "Training Programs", url: "/training" },
      { name: "The Founder Lab Masterclass", url: "/register/the-founder-lab-masterclass" },
      { name: "Privacy Policy", url: "/privacy" },
      { name: "Terms of Service", url: "/terms" },
      { name: "Refund Policy", url: "/refund" },
      { name: "Cookie Policy", url: "/cookies" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero eyebrow="Directory" title="HTML" accent="Sitemap">
          Find every page, service, product, training program, and legal resource on NetBots.
        </PageHero>

        <section className={cn(container, "py-14 sm:py-20")}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {sitemapSections.map((section) => (
              <div key={section.title} className="rounded-3xl bg-surface p-7">
                <h2 className="border-b border-border pb-3 text-xl font-medium">{section.title}</h2>
                <ul className="mt-5 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.url}>
                      <Link
                        href={link.url}
                        className="group flex items-center justify-between text-sm text-muted-foreground transition-colors hover:text-brand-strong"
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
