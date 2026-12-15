import { LegalPage } from "@/components/site/LegalPage";

export default function HotelSyncTermsPage() {
  return (
    <LegalPage
      eyebrow="HotelSync Legal"
      title="Terms of Service -"
      accent="HotelSync"
      lastUpdated="July 2026"
      intro="By downloading, setting up, or deploying the HotelSync desktop software provided by Net Bots (SMC-Private) Limited, you agree to be bound by these Terms of Service."
      sections={[
        {
          heading: "1. Acceptance of Terms",
          body: "These Terms of Service govern your installation, activation, and operational use of HotelSync PMS across your hospitality property.",
        },
        {
          heading: "2. Licensing Scope",
          body: "Based on your chosen subscription tier (Monthly, Yearly, Lifetime, or Commission), NetBots grants you a limited, non-exclusive, non-transferable desktop license key to run the HotelSync PMS software for your business property operations.",
        },
        {
          heading: "3. Billing & Payments",
          body: "If you purchase the Commission model (1% of whole season profit), you agree to submit correct financial summaries to NetBots at the end of each season cycle. Failure to pay monthly or yearly billing keys may result in local software deactivation.",
        },
      ]}
    />
  );
}
