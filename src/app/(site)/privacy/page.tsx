import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublicSiteSettings, type PublicSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How RJ Automation handles contact enquiries, project information, and personal data.",
  pathname: "/privacy",
});

function getSections(settings: PublicSiteSettings): LegalSection[] {
  return [
  {
    id: "controller",
    title: "1. Who is responsible",
    body: <p>RJ Automation is an independent automation and software practice based in India. For privacy questions or requests, contact <a href={settings.email ? `mailto:${settings.email}` : `tel:${settings.phone.replace(/\s+/g, "")}`} className="font-semibold text-emerald-800 underline underline-offset-4">{settings.email || settings.phone}</a>.</p>,
  },
  {
    id: "information",
    title: "2. Information collected",
    body: <><p>When you use the contact form, we collect the details you choose to provide: name, email, optional phone number and company, the service you are interested in, an optional budget range, and your message. Messages are stored in the project database so they can be answered and managed; the owner may add an internal follow-up status and private notes.</p><p>When we work together, we may also process business contact details, project requirements, and limited system or test data that you authorise us to access. Please do not send passwords, API keys, payment details, or sensitive customer information through the public website.</p><p>Basic technical information may be processed by the hosting provider to deliver and secure the website.</p></>,
  },
  {
    id: "purposes",
    title: "3. Why information is used",
    body: <ul><li>To respond to an enquiry and discuss a possible engagement.</li><li>To deliver, support, and document services you request.</li><li>To protect the website and prevent spam or misuse.</li><li>To meet legal, accounting, or dispute-resolution obligations.</li></ul>,
  },
  {
    id: "legal-basis",
    title: "4. Legal grounds",
    body: <p>Information is processed where it is necessary to respond to your request or perform a contract, where required to meet a legal obligation, where needed for legitimate operational and security interests, or where you have given consent. If a legal basis requires consent, you may withdraw it for future processing.</p>,
  },
  {
    id: "service-providers",
    title: "5. Service providers and international transfers",
    body: <p>Website hosting, database, email delivery, automation, and AI providers may process information as needed to provide their services. Providers are selected for the project requirements and may host data outside India. Their own terms and privacy notices apply. Where practical, only the minimum necessary information is shared and customer data is not sent to an AI service without agreement.</p>,
  },
  {
    id: "ai",
    title: "6. AI and connected services",
    body: <p>Some projects may use AI models or other external APIs. Before connecting real data, the project scope should identify the provider, data involved, and any human review needed. Third-party services may retain or process inputs under their own policies; do not assume that an AI service is private or error-free unless its terms and configuration establish that.</p>,
  },
  {
    id: "retention",
    title: "7. Retention and security",
    body: <p>Enquiry information is retained only as long as needed to respond, maintain relevant business records, meet legal obligations, and resolve disputes. Project records are retained for the engagement and any agreed support period, unless a different retention period is agreed. Reasonable safeguards are used, but no internet transmission or storage method can be guaranteed completely secure.</p>,
  },
  {
    id: "cookies",
    title: "8. Cookies and analytics",
    body: <p>This website does not use advertising cookies or cross-site advertising trackers. If enabled for a deployment, Vercel Web Analytics measures page visits and site performance and records when a visitor starts a WhatsApp inquiry or selects a booking action. Those custom events contain only a coarse inquiry type or interface location—not form values, message text, names, email addresses, or phone numbers. Sentry processes technical error and diagnostic events. These tools may receive information such as the page URL and browser or device details needed to understand usage or diagnose a fault. They are disabled unless configured by the site owner. Their providers may process data outside India under their own privacy terms. Do not include personal or sensitive information in URLs or diagnostic data; any consent required by applicable law must be obtained before enabling optional analytics.</p>,
  },
  {
    id: "rights",
    title: "9. Your choices and rights",
    body: <p>You may ask to access, correct, or delete personal information held about you, or object to or restrict certain processing, subject to applicable law and legitimate recordkeeping requirements. You may also raise a concern with the relevant data-protection authority. To make a request, contact <a href={settings.email ? `mailto:${settings.email}` : `tel:${settings.phone.replace(/\s+/g, "")}`} className="font-semibold text-emerald-800 underline underline-offset-4">{settings.email || settings.phone}</a>; reasonable identity checks may be needed.</p>,
  },
  {
    id: "children",
    title: "10. Children",
    body: <p>This website and its services are intended for businesses and adults. We do not knowingly collect personal information from children. If you believe a child has provided information, contact us so it can be reviewed and deleted where appropriate.</p>,
  },
  {
    id: "changes",
    title: "11. Changes to this policy",
    body: <p>This policy may be updated to reflect changes to services, legal requirements, or website functionality. The latest version and its update date will be published on this page.</p>,
  },
  {
    id: "contact",
    title: "12. Contact",
    body: <p>For privacy questions or a request about your information, contact <a href={settings.email ? `mailto:${settings.email}` : `tel:${settings.phone.replace(/\s+/g, "")}`} className="font-semibold text-emerald-800 underline underline-offset-4">{settings.email || settings.phone}</a>.</p>,
  },
  ];
}

export default async function PrivacyPage() {
  const settings = await getPublicSiteSettings();
  return <LegalPage title="Privacy Policy" eyebrow="LEGAL / PRIVACY" intro="This policy describes how information is handled when you browse the RJ Automation website, submit an enquiry, or engage the practice for services." sections={getSections(settings)} />;
}
