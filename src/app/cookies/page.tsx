import { LegalPage } from "@/components/site/LegalPage";

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      lastUpdated="July 7, 2026"
      intro="This Cookie Policy explains how Net Bots (SMC-Private) Limited uses cookies and similar tracking technologies when you interact with our websites and applications."
      sections={[
        {
          heading: "1. What Are Cookies?",
          body: "Cookies are small text files stored on your device that help websites recognize you, load page variables, and save preferences.",
        },
        {
          heading: "2. Categories of Cookies We Use",
          body: "We classify our cookies into the following categories:",
          bullets: [
            "Essential Cookies: Critical for navigation, user login sessions, and secure form submissions.",
            "Analytics Cookies: Help us measure site activity, traffic flow, and identify performance bottlenecks.",
            "Marketing Cookies: Used to track high-converting advertising campaigns and direct-response signals.",
          ],
        },
        {
          heading: "3. How to Manage Cookies",
          body: "You can modify your browser settings to decline cookies or choose to delete specific cookies. Note that disabling essential cookies may impact web application functionality.",
        },
      ]}
    />
  );
}
