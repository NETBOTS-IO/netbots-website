"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { media } from "@/content/media";
import { cn } from "@/lib/utils";
import { BtnArrow, btn, container } from "@/components/site/ui";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Insights" },
  { href: "/training", label: "Training" },
  { href: "/about", label: "About" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const darkHeroRoutes = new Set([
    "/",
    "/about",
    "/services",
    "/products",
    "/products/hotel-sync",
    "/products/hotel-sync/privacy",
    "/products/hotel-sync/terms",
    "/products/synapse-os",
    "/portfolio",
    "/blog",
    "/careers",
    "/faq",
    "/audit",
    "/contact",
    "/training",
    "/register/the-founder-lab-masterclass",
    "/privacy",
    "/terms",
    "/refund",
    "/cookies",
  ]);
  const hasDarkHero =
    darkHeroRoutes.has(pathname) ||
    (pathname.startsWith("/services/") && pathname.split("/").length === 3) ||
    (pathname.startsWith("/blog/") && pathname.split("/").length === 3);
  const isLightTopPage = !hasDarkHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ink-foreground transition-colors duration-300",
        scrolled || open || isLightTopPage ? "bg-ink/95 shadow-sm backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className={cn(container, "flex h-20 items-center justify-between gap-6")}>
        <Link
          href="/"
          className="inline-flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <img
            src={media.logo}
            alt="NetBots - Custom Software, AI Automation & Growth Marketing"
            width={146}
            height={40}
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[0.975rem] transition-colors hover:text-brand",
                  active ? "text-brand" : "text-ink-foreground/90",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className={cn(btn.light, "hidden sm:inline-flex")}>
            <BtnArrow />
            Contact Us
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-ink-border lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="border-t border-ink-border bg-ink/98 lg:hidden">
          <div className={cn(container, "flex flex-col py-4")}>
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn("py-3 text-lg transition-colors", active && "text-brand")}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/contact" className={cn(btn.light, "mt-3")} onClick={() => setOpen(false)}>
              <BtnArrow />
              Contact Us
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
