 "use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  Bed,
  Calculator,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Users,
  Utensils,
} from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Eyebrow, PageHero, btn, container } from "@/components/site/ui";
import { getStoredUTM } from "@/components/tracking/UTMTracker";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const hotelSyncFaqs = [
  {
    q: "Does HotelSync require a continuous internet connection?",
    a: "No, HotelSync is a native desktop application that runs completely offline on your computer. You only need an internet connection if you wish to use cloud backups, email notifications, or the automatic owner reports via WhatsApp.",
  },
  {
    q: "How does the automated WhatsApp owner reporting work?",
    a: "HotelSync features a built-in integration that compiles key daily hotel stats (total check-ins, sales revenue, F&B orders, cash book status) and sends them directly as a text notification to the owner's WhatsApp number.",
  },
  {
    q: "Can we run HotelSync on multiple computers simultaneously?",
    a: "Yes. HotelSync can be set up in a Local Area Network (LAN) database configuration so reception, restaurant billing, manager's office, and accounts sync instantly in real time.",
  },
  {
    q: "Is staff training required to use the software?",
    a: "We designed HotelSync with extreme simplicity in mind. Staff members with basic computer skills can learn check-ins, billing, and restaurant POS orders in under 30 minutes.",
  },
  {
    q: "How secure is our hotel data?",
    a: "Your database resides locally on your machines for complete privacy, with configurable automatic local backups every time the application closes.",
  },
  {
    q: "What are the hardware requirements to run HotelSync?",
    a: "HotelSync runs smoothly on any basic Windows 10 or 11 PC with at least 4GB of RAM and a standard Intel Core i3 or equivalent processor.",
  },
  {
    q: "Are there any hidden transaction fees or commissions on guest check-ins?",
    a: "Absolutely not. HotelSync is a flat-rate software mode, ou keep 100% of your room rents and restaurant dining revenue.",
  },
];

const showcaseItems = [
  {
    badge: "Front Office PMS",
    title: "Fast Guest Check-In & Group Bookings",
    desc: "Process guest check-ins and multi-room reservations in under 30 seconds. Search existing guests or register new ones, assign rooms across floors, add extra mattresses, and apply stay discounts seamlessly.",
    bullets: [
      "4-step guided check-in: Guest, Rooms, Booking Details & Payment",
      "Multi-room selection with live floor and availability filtering",
      "Corporate guest billing, referral tracking & flexible discounts",
    ],
    image: "/images/hotel-sync/check-in.jpg",
    alt: "HotelSync v1.3.0 Check-In Interface with Guest Selection and Multi-Room Booking",
  },
  {
    badge: "Corporate & Group",
    title: "Company Block Room Booking",
    desc: "Book entire room blocks under a company or individual name without requiring guest details upfront. Negotiate custom corporate or VIP nightly rates and add guest names upon arrival.",
    bullets: [
      "Company & person block booking with custom negotiated rates",
      "Billing package selection (Room Only, Breakfast, Full Board)",
      "Dedicated Guest Arrival workflow to assign rooms on check-in",
    ],
    image: "/images/hotel-sync/company-booking.jpg",
    alt: "HotelSync v1.3.0 Company Room Booking and Corporate Block Management",
  },
  {
    badge: "Transportation & Fleet",
    title: "Vehicle Registry & Fleet Management",
    desc: "Manage hotel-owned and external rental vehicles directly inside HotelSync. Track daily and hourly rates, fuel inclusion, driver details, and live fleet availability for guest trips.",
    bullets: [
      "Track hotel-owned vs. external rental vehicles in one registry",
      "Configure daily and hourly rates with optional fuel billing",
      "Filter by ownership and live availability for trip bookings",
    ],
    image: "/images/hotel-sync/fleet-management.png",
    alt: "HotelSync v1.3.0 Vehicle Registry and Fleet Management Dashboard",
  },
  {
    badge: "Configurable Policies",
    title: "Granular Hotel Settings & Automation",
    desc: "Tailor every operational rule to your property, from shared reservation queues and auto no-show timers to advance payment percentages, cancellation charges, and WhatsApp owner reports.",
    bullets: [
      "Workflow toggles for reservation queues & same-day booking",
      "Automated no-show alerts, grace periods & advance rules",
      "Discount caps, invoice customization, and license controls",
    ],
    image: "/images/hotel-sync/hotel-settings.jpg",
    alt: "HotelSync v1.3.0 Hotel Settings, Booking Policies, and No-Show Automation",
  },
  {
    badge: "Secure Desktop Access",
    title: "HotelSync v1.3.0 Unified Login",
    desc: "A clean, role-based desktop entry point for front-desk staff, managers, and administrators, keeping bookings, room availability, receipts, and WhatsApp reporting under one roof.",
    bullets: [
      "Role-based staff authentication and access control",
      "Offline-first desktop architecture with local data sovereignty",
      "Direct support contact & versioned enterprise releases",
    ],
    image: "/images/hotel-sync/login.jpg",
    alt: "HotelSync v1.3.0 Desktop Application Login Screen",
  },
];

export default function HotelSyncPage() {
  const [formData, setFormData] = useState({
    clientName: "",
    hotelName: "",
    contactEmail: "",
    contactPhone: "",
    propertySize: "medium",
    clientMessage: "",
    honeypot: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) {
      setIsSubmitted(true);
      return;
    }
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "hotelsync",
          name: formData.clientName,
          email: formData.contactEmail,
          phone: formData.contactPhone,
          hotelName: formData.hotelName,
          propertySize: formData.propertySize,
          message: formData.clientMessage,
          utmData: getStoredUTM(),
        }),
      });
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const errData = await response.json();
        setSubmitError(errData.error || "Failed to submit request. Please try again.");
      }
    } catch {
      setSubmitError("An error occurred. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="HotelSync PMS · NetBots Hospitality"
          title="Best Offline Hotel Management System in Pakistan:"
          accent="HotelSync"
        >
          <p>
            The ultimate offline desktop hotel software and property management system (PMS) built to
            digitize guest check-ins, automated billing, restaurant POS orders, and accounting ledger
            cashbook, ngineered to run without internet connectivity in remote regions like Skardu and Hunza.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className={btn.light}>
              Start Free Trial
            </a>
            <a href="#showcase" className={btn.outline}>
              Explore Capabilities
            </a>
          </div>
        </PageHero>

        {/* Dashboard Preview + Key Metrics */}
        <section className={cn(container, "py-12 sm:py-16")}>
          <div className="overflow-hidden rounded-3xl border border-border bg-surface p-3 shadow-card sm:p-5">
            <Image
              src="/images/hotel-sync/dashboard.jpg"
              alt="HotelSync v1.3.0 Desktop Dashboard - Room Availability Snapshot and Offline PMS"
              width={1200}
              height={720}
              className="w-full rounded-2xl object-cover"
              priority
            />
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-5 rounded-3xl bg-surface p-7 sm:p-9 lg:grid-cols-4">
            {[
              { value: "100%", label: "Offline-First Desktop PMS" },
              { value: "0ms", label: "Real-Time LAN PC Sync" },
              { value: "50%", label: "Lower Cost vs Cloud PMS" },
              { value: "30s", label: "Fast Guest Check-In" },
            ].map((st) => (
              <div key={st.label}>
                <dt className="eyebrow text-xs text-muted-foreground">{st.label}</dt>
                <dd className="mt-2 font-display text-4xl font-medium text-foreground">{st.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Suite Overview */}
        <section id="features" className={cn(container, "py-10 sm:py-14")}>
          <Eyebrow>Complete Suite</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
            Complete Hotel Management System Suite
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Bed,
                title: "Front Desk Operations",
                desc: "Process reservations, walk-ins, guest folios, and real-time room statuses instantly.",
              },
              {
                icon: Utensils,
                title: "Restaurant POS Billing",
                desc: "Touch-friendly F&B billing, kitchen order tickets (KOT), and room folio transfers.",
              },
              {
                icon: Calculator,
                title: "Double-Entry Accounting",
                desc: "Automated cashbooks, P&L reports, asset registers, and vendor ledger balances.",
              },
              {
                icon: Users,
                title: "HR & Roster Management",
                desc: "Daily staff attendance, morning/night shift rosters, bonuses, and net payroll.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl bg-surface p-7">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand-strong">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-medium">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Capabilities Showcase */}
        <section id="showcase" className="scroll-mt-24 px-2 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <div className={cn(container, "py-14 sm:py-20")}>
              <p className="eyebrow text-brand">Core Capabilities</p>
              <h2 className="mt-4 text-3xl font-medium sm:text-4xl lg:text-5xl">
                Every Module Included. Zero Hidden Costs.
              </h2>

              <div className="mt-12 space-y-8">
                {showcaseItems.map((item, idx) => (
                  <div
                    key={item.title}
                    className="grid items-center gap-8 rounded-3xl border border-ink-border bg-ink-raised/50 p-6 sm:p-8 lg:grid-cols-2"
                  >
                    <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                      <span className="eyebrow text-xs text-brand">{item.badge}</span>
                      <h3 className="mt-3 text-2xl font-medium sm:text-3xl">{item.title}</h3>
                      <p className="mt-4 leading-relaxed text-ink-muted">{item.desc}</p>
                      <ul className="mt-5 space-y-2.5 text-sm text-ink-muted">
                        {item.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5">
                            <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={600}
                        height={380}
                        className="w-full rounded-2xl border border-ink-border object-cover"
                      />
                    </div>
                  </div>
                ))}

                {/* OTA Channel Manager */}
                <div className="grid items-center gap-8 rounded-3xl border border-ink-border bg-ink-raised/50 p-6 sm:p-8 lg:grid-cols-2">
                  <div>
                    <span className="eyebrow text-xs text-brand">Automatic Synchronization</span>
                    <h3 className="mt-3 text-2xl font-medium sm:text-3xl">
                      OTA Channel Manager Integration
                    </h3>
                    <p className="mt-4 leading-relaxed text-ink-muted">
                      Synchronize reservations, live inventory updates, and room rates automatically
                      with <strong>Agoda</strong>, <strong>Booking.com</strong>, and <strong>Bookme.pk</strong>.
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-ink-border bg-ink p-10 text-center">
                    <RefreshCw className="size-12 text-brand" aria-hidden="true" />
                    <p className="mt-4 text-lg font-medium">Bookme.pk · Booking.com · Agoda</p>
                    <p className="mt-1 text-sm text-ink-muted">Two-way reservation &amp; rate sync</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="comparison" className={cn(container, "py-14 sm:py-20")}>
          <Eyebrow>Why HotelSync</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl">
            Why HotelSync is Built Better for Pakistan
          </h2>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-border bg-card shadow-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-5">Core Capability</th>
                  <th className="p-5 text-brand-strong">HotelSync PMS (Best Value)</th>
                  <th className="p-5">Cloud-Based PMS (e.g. Munshi10)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  {
                    cap: "Licensing Model",
                    hs: "Flexible custom licensing and lifetime ownership options.",
                    cl: "Perpetual monthly subscriptions that scale up per room.",
                  },
                  {
                    cap: "Internet Resilience",
                    hs: "100% Offline-First. Zero downtime during fiber or power outages.",
                    cl: "Stops working immediately when internet drops.",
                  },
                  {
                    cap: "Local Network Speed",
                    hs: "Instant LAN Sync (0ms latency) across reception & POS.",
                    cl: "High latency lag during peak hours.",
                  },
                  {
                    cap: "Data Privacy",
                    hs: "100% secure local database on your own PCs.",
                    cl: "Stored on third-party shared cloud servers.",
                  },
                ].map((row) => (
                  <tr key={row.cap}>
                    <td className="p-5 font-medium">{row.cap}</td>
                    <td className="p-5 text-foreground">
                      <span className="inline-flex items-center gap-2 font-medium text-brand-strong">
                        <Check className="size-4" aria-hidden="true" />
                        {row.hs}
                      </span>
                    </td>
                    <td className="p-5 text-muted-foreground">
                      <span className="inline-flex items-center gap-2">
                        <AlertTriangle className="size-4 text-amber-500" aria-hidden="true" />
                        {row.cl}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={cn(container, "max-w-4xl py-14 sm:py-20")}>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 text-3xl font-medium sm:text-4xl">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-8 rounded-2xl bg-surface px-6">
            {hotelSyncFaqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="py-5 text-left font-display text-lg font-normal">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Lead Form */}
        <section id="contact" className="scroll-mt-24 px-2 pb-6 sm:px-4">
          <div className="ink-glow rounded-3xl text-ink-foreground">
            <div className={cn(container, "grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr]")}>
              <div>
                <p className="eyebrow text-brand">Get Started</p>
                <h2 className="mt-3 text-3xl font-medium sm:text-4xl">Get Started with HotelSync</h2>
                <p className="mt-4 leading-relaxed text-ink-muted">
                  Request a free trial download link, schedule a virtual demo call, or ask for custom deployment configurations.
                </p>
                <ul className="mt-8 space-y-4 text-sm text-ink-muted">
                  <li className="flex items-center gap-3">
                    <Mail className="size-4 text-brand" aria-hidden="true" />
                    <span>support@netbots.io · hotelsync@netbots.io</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="size-4 text-brand" aria-hidden="true" />
                    <span>+92 343 3757372</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="size-4 text-brand" aria-hidden="true" />
                    <span>NetBots (SMC-Private) Limited, Pakistan</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl bg-card p-7 text-foreground shadow-card sm:p-10">
                {!isSubmitted ? (
                  <form id="leadForm" onSubmit={handleFormSubmit} className="space-y-5">
                    <input
                      type="text"
                      id="honeypot"
                      name="honeypot"
                      value={formData.honeypot}
                      onChange={handleInputChange}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    {submitError ? (
                      <p className="text-sm font-semibold text-destructive">{submitError}</p>
                    ) : null}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="clientName" className="block text-sm font-medium">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="clientName"
                          required
                          placeholder="e.g. Syed Saqlain Abbas"
                          value={formData.clientName}
                          onChange={handleInputChange}
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="hotelName" className="block text-sm font-medium">
                          Hotel / Resort Name
                        </label>
                        <input
                          type="text"
                          id="hotelName"
                          required
                          placeholder="e.g. Hunza Serena Inn"
                          value={formData.hotelName}
                          onChange={handleInputChange}
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand"
                        />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="contactEmail" className="block text-sm font-medium">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="contactEmail"
                          required
                          placeholder="e.g. info@netbots.io"
                          value={formData.contactEmail}
                          onChange={handleInputChange}
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="contactPhone" className="block text-sm font-medium">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="contactPhone"
                          required
                          placeholder="e.g. +92 343 3757372"
                          value={formData.contactPhone}
                          onChange={handleInputChange}
                          className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="propertySize" className="block text-sm font-medium">
                        Property Size
                      </label>
                      <select
                        id="propertySize"
                        value={formData.propertySize}
                        onChange={handleInputChange}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base outline-none focus:border-brand"
                      >
                        <option value="small">Guesthouse / Small Hotel (Under 20 rooms)</option>
                        <option value="medium">Mid-Scale Hotel (20-60 rooms)</option>
                        <option value="large">Large Hotel / Resort (60+ rooms)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="clientMessage" className="block text-sm font-medium">
                        Additional Requirements (Optional)
                      </label>
                      <textarea
                        id="clientMessage"
                        rows={4}
                        placeholder="Tell us if you need multiple POS terminals, special ledger accounts, etc."
                        value={formData.clientMessage}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-input bg-background p-3.5 text-base outline-none focus:border-brand"
                      />
                    </div>
                    <button type="submit" disabled={isSubmitting} className={cn(btn.dark, "w-full")}>
                      {isSubmitting ? "Sending Request..." : "Submit Request & Get Quote"}
                    </button>
                  </form>
                ) : (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="mx-auto size-12 text-brand-strong" aria-hidden="true" />
                    <h3 className="mt-4 text-2xl font-medium">Request Submitted Successfully!</h3>
                    <p className="mt-2 text-muted-foreground">
                      Thank you! Your inquiry has been received. Our hospitality engineering team will contact you shortly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
