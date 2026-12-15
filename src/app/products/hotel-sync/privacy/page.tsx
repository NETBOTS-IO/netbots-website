import { LegalPage } from "@/components/site/LegalPage";

export default function HotelSyncPrivacyPage() {
  return (
    <LegalPage
      eyebrow="HotelSync Legal"
      title="Privacy Policy -"
      accent="HotelSync"
      lastUpdated="July 2026"
      intro="HotelSync is an offline-first desktop Property Management System built by Net Bots (SMC-Private) Limited. This policy explains how licensing and local operational data are handled."
      sections={[
        {
          heading: "1. Information We Collect",
          body: "We collect information you provide directly to us when you request a trial license, communicate with our support desk, or buy licensing keys for HotelSync. This includes your business name, contact details, email addresses, phone numbers, and invoice information.",
        },
        {
          heading: "2. Use of Information",
          body: "We use the information we collect to verify licensing, issue key activations, process transactional invoicing, deliver daily WhatsApp reporting configurations, and provide responsive technical support diagnostics.",
        },
        {
          heading: "3. Local Data Storage & Absolute Privacy",
          body: "HotelSync is a local desktop application PMS. Your guest logs, occupancy files, financial ledgers, and table orders are stored strictly on your local computer hard drives or within your own private Local Area Network (LAN) server database. Net Bots (SMC-Private) Limited does not upload, copy, or monitor your guest entries or local accounting data.",
        },
      ]}
    />
  );
}
