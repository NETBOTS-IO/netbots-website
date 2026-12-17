import Link from "next/link";
import { Star } from "lucide-react";

import { media } from "@/content/media";
import { company, products, services } from "@/content/site";
import { cn } from "@/lib/utils";
import { container } from "@/components/site/ui";
import { CookiePreferencesButton } from "@/components/consent/CookieBanner";

const linkClass = "text-ink-muted transition-colors hover:text-brand";

function ClutchBadge() {
  return (
    <a
      href="https://clutch.co/profile/netbots-smc-private"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="NetBots on Clutch - Verified Agency Profile"
      className="group flex items-center gap-3.5 rounded-2xl border border-ink-border bg-ink-raised/70 px-4 py-3 transition-colors hover:border-brand/50"
    >
      <svg viewBox="0 0 36 36" className="size-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#17313B" />
        <path
          d="M24.2 22.8a7.4 7.4 0 0 1-5.5 2.4c-4.3 0-7.5-3.1-7.5-7.2s3.2-7.2 7.5-7.2c2.2 0 4.2.9 5.5 2.4l-2.3 2.1a4.3 4.3 0 0 0-3.2-1.4c-2.5 0-4.2 1.8-4.2 4.1s1.7 4.1 4.2 4.1c1.3 0 2.4-.5 3.2-1.4l2.3 2.1z"
          fill="#FFFFFF"
        />
        <circle cx="19" cy="18" r="2.1" fill="#FF3D2E" />
      </svg>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-ink-foreground">Clutch</span>
          <span className="rounded bg-[#FF3D2E]/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#FF6B5E]">
            B2B
          </span>
        </div>
        <p className="mt-0.5 font-mono text-xs text-ink-muted">Verified Agency Profile</p>
      </div>
    </a>
  );
}

function TrustpilotBadge() {
  return (
    <a
      href="https://www.trustpilot.com/review/netbots.io"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="NetBots on Trustpilot - 3.8 out of 5 rating"
      className="group flex items-center gap-3.5 rounded-2xl border border-ink-border bg-ink-raised/70 px-4 py-3 transition-colors hover:border-brand/50"
    >
      <svg viewBox="0 0 36 36" className="size-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#00B67A" />
        <path
          d="M18 7.5l2.8 8.6h9l-7.3 5.3 2.8 8.6-7.3-5.3-7.3 5.3 2.8-8.6-7.3-5.3h9L18 7.5z"
          fill="#FFFFFF"
        />
      </svg>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-ink-foreground">Trustpilot</span>
          <div className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 3 }).map((_, i) => (
              <Star key={i} className="size-3 fill-[#00B67A] text-[#00B67A]" />
            ))}
            <span className="relative inline-flex size-3">
              <Star className="size-3 text-ink-muted/50" />
              <span className="absolute inset-y-0 left-0 w-[80%] overflow-hidden">
                <Star className="size-3 fill-[#00B67A] text-[#00B67A]" />
              </span>
            </span>
            <Star className="size-3 text-ink-muted/50" />
          </div>
        </div>
        <p className="mt-0.5 font-mono text-xs text-ink-muted">3.8 / 5.0 · View Reviews</p>
      </div>
    </a>
  );
}

function GoogleReviewsBadge() {
  return (
    <a
      href="https://share.google/gaaUuXSdFdCxJhEj1"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="NetBots on Google - 5.0 rating from 5 reviews"
      className="group flex items-center gap-3.5 rounded-2xl border border-ink-border bg-ink-raised/70 px-4 py-3 transition-colors hover:border-brand/50"
    >
      <svg viewBox="0 0 36 36" className="size-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#0036AB" />
        <path
          d="M18 9c-5 0-9 4-9 9s4 9 9 9c4.5 0 8.2-3.3 8.9-7.6h-8.9v-3.1h12.2c.2.9.3 1.8.3 2.8 0 6.8-4.7 11.4-12.5 11.4-6.9 0-12.5-5.6-12.5-12.5S11.1 5.5 18 5.5c3.4 0 6.2 1.2 8.4 3.3l-2.5 2.4C22.4 9.8 20.4 9 18 9z"
          fill="#FFFFFF"
        />
      </svg>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-ink-foreground">Google Reviews</span>
          <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3 fill-current" />
            ))}
          </div>
        </div>
        <p className="mt-0.5 font-mono text-xs text-ink-muted">5.0 ★ · 5 Reviews</p>
      </div>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="mt-3 bg-ink-deep text-ink-foreground">
      <div className={cn(container, "py-16")}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center transition-opacity duration-200 hover:opacity-90"
            >
              <img
                src={media.logo}
                alt="NetBots"
                width={146}
                height={40}
                loading="lazy"
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-muted">{company.tagline}</p>

            {/* Verified Review Platforms */}
            <div className="mt-7 flex flex-wrap gap-3">
              <ClutchBadge />
              <TrustpilotBadge />
              <GoogleReviewsBadge />
            </div>
          </div>

          <div>
            <h2 className="text-xl">Company</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/about" className={linkClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className={linkClass}>
                  Portfolio &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blog" className={linkClass}>
                  Insights &amp; Articles
                </Link>
              </li>
              <li>
                <Link href="/audit" className={linkClass}>
                  Free Architecture Audit
                </Link>
              </li>
              <li>
                <Link href="/training" className={linkClass}>
                  Training &amp; Masterclass
                </Link>
              </li>
              <li>
                <Link href="/register/the-founder-lab-masterclass" className={linkClass}>
                  The Founder Lab
                </Link>
              </li>
              <li>
                <Link href="/careers" className={linkClass}>
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/faq" className={linkClass}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className={linkClass}>
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl">Products &amp; Legal</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/products" className={linkClass}>
                  All Products
                </Link>
              </li>
              {products.map((p) => (
                <li key={p.id}>
                  <Link
                    href={p.link ? p.link.href : `/products#${p.id}`}
                    className={linkClass}
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li className="border-t border-ink-border/60 pt-3">
                <Link href="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={linkClass}>
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund" className={linkClass}>
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className={linkClass}>
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/products/hotel-sync/privacy" className={linkClass}>
                  HotelSync Privacy
                </Link>
              </li>
              <li>
                <Link href="/products/hotel-sync/terms" className={linkClass}>
                  HotelSync Terms
                </Link>
              </li>
              <li>
                <CookiePreferencesButton className={cn(linkClass, "cursor-pointer text-left")} />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-ink-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow text-ink-muted">Skardu HQ</p>
            <a
              href={company.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkClass, "mt-3 block leading-relaxed")}
            >
              {company.address}
            </a>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Rawalpindi Branch</p>
            <p className="mt-3 leading-relaxed text-ink-muted">
              {company.branchAddress}
            </p>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Email</p>
            <a href={`mailto:${company.email}`} className={cn(linkClass, "mt-3 block")}>
              {company.email}
            </a>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">WhatsApp</p>
            <a
              href={company.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkClass, "mt-3 block")}
            >
              {company.whatsapp}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ink-border pt-8 text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {company.legalName}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href="/sitemap.xml" className={linkClass}>
                Sitemap
              </a>
            </li>
            {company.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
