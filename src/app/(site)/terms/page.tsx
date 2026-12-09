import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublicSiteSettings, type PublicSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms that apply to automation, AI, integration, and software services provided by RJ Automation.",
  pathname: "/terms",
});

function getSections(settings: PublicSiteSettings): LegalSection[] {
  return [
  {
    id: "services",
    title: "1. Services and scope",
    body: <><p>RJ Automation provides independent consulting, workflow automation, AI integration, software development, and related support services. The specific work, deliverables, assumptions, milestones, and exclusions for an engagement will be described in a written proposal or statement of work.</p><p>Work outside the agreed scope may require a revised estimate and written approval before it begins. Timelines depend on timely access, decisions, and materials from you and on the availability and operation of third-party platforms.</p></>,
  },
  {
    id: "engagement",
    title: "2. Fees, payment, and changes",
    body: <><p>Fees, billing milestones, taxes, and payment due dates will be set out in the accepted proposal. Unless stated otherwise, invoices are payable within 14 calendar days. Applicable Indian taxes will be added where required by law.</p><p>Work may be paused for overdue undisputed invoices after reasonable notice. If requirements change, both parties will agree in writing on the impact to fee and timeline before additional work proceeds.</p></>,
  },
  {
    id: "responsibilities",
    title: "3. Client responsibilities",
    body: <><p>You are responsible for providing accurate requirements, lawful instructions, timely feedback, and access to systems and data that you are authorised to share. You remain responsible for reviewing outputs, approving customer-facing communications, and making business decisions.</p><p>You must maintain your own backups and ensure that your use of connected systems complies with the terms and policies of those providers.</p></>,
  },
  {
    id: "intellectual-property",
    title: "4. Intellectual property",
    body: <><p>After full payment, project-specific deliverables created for you are assigned or licensed to you as described in the proposal. RJ Automation retains ownership of pre-existing tools, reusable components, know-how, templates, and general techniques used to create those deliverables.</p><p>Third-party software, libraries, APIs, and platform materials remain subject to their own licences and terms. No ownership of a third-party service or model is transferred through an engagement.</p></>,
  },
  {
    id: "confidentiality",
    title: "5. Confidentiality",
    body: <p>Each party will use reasonable care to protect non-public information received from the other and will use it only for the engagement. This does not apply to information that is public without breach, independently developed, already lawfully known, or required to be disclosed by law. Access will be limited to what is needed to perform the agreed work.</p>,
  },
  {
    id: "third-party",
    title: "6. Third-party tools, APIs, and AI",
    body: <><p>Automations may rely on third-party platforms such as cloud providers, messaging services, CRMs, AI models, or integration tools. Those services are governed by their own terms, pricing, availability, and privacy practices. Unless expressly included in a proposal, you are responsible for your own subscriptions and usage charges.</p><p>Third-party services may change, rate-limit, or discontinue features. AI outputs can be incomplete or incorrect; they should be reviewed before being used for consequential decisions or sent to customers. No AI output is a substitute for professional advice.</p></>,
  },
  {
    id: "data",
    title: "7. Data handling and security",
    body: <p>Both parties will use reasonable technical and organisational measures appropriate to the engagement. You should not provide sensitive personal data, passwords, payment-card information, or production customer data unless the scope and safeguards have been agreed in advance. Further information is in the <a href="/privacy" className="font-semibold text-emerald-800 underline underline-offset-4">Privacy Policy</a>.</p>,
  },
  {
    id: "warranty",
    title: "8. Testing, support, and warranty",
    body: <><p>Deliverables will be tested against the acceptance criteria described in the agreed scope. Unless a separate support or maintenance plan is agreed, post-handover monitoring, provider changes, new features, and ongoing operations are not included.</p><p>RJ Automation will use reasonable skill and care but cannot guarantee uninterrupted operation of third-party services or a particular business outcome. Any issue caused by a defect in the delivered work reported within 30 days of handover will be reviewed and, where within scope, corrected without additional professional fees.</p></>,
  },
  {
    id: "liability",
    title: "9. Limitation of liability",
    body: <><p>To the maximum extent permitted by applicable law, neither party is liable to the other for indirect, incidental, special, or consequential loss, including lost profits, revenue, data, or goodwill. This does not limit liability that cannot lawfully be limited, including liability for fraud or wilful misconduct.</p><p>Subject to the foregoing, each party’s aggregate liability arising from an engagement will not exceed the professional fees paid or payable for that engagement in the 3 months before the event giving rise to the claim.</p></>,
  },
  {
    id: "termination",
    title: "10. Suspension and termination",
    body: <p>Either party may terminate an engagement by written notice as described in the proposal, or immediately for a material breach that remains uncured 14 days after written notice. On termination, you will pay for approved work completed and committed expenses through the termination date. Any completed, paid-for deliverables will be handed over in their then-current state.</p>,
  },
  {
    id: "law",
    title: "11. Governing law and disputes",
    body: <p>These terms are governed by the laws of India. The parties will first try in good faith to resolve a dispute through a direct discussion. If it cannot be resolved, the courts of competent jurisdiction in India will have exclusive jurisdiction, subject to mandatory local law.</p>,
  },
  {
    id: "contact",
    title: "12. Contact",
    body: <p>Questions about these terms can be sent to <a href={settings.email ? `mailto:${settings.email}` : `tel:${settings.phone.replace(/\s+/g, "")}`} className="font-semibold text-emerald-800 underline underline-offset-4">{settings.email || settings.phone}</a>.</p>,
  },
  ];
}

export default async function TermsPage() {
  const settings = await getPublicSiteSettings();
  return <LegalPage title="Terms & Conditions" eyebrow="LEGAL / TERMS OF SERVICE" intro="These terms explain how independent consulting and build engagements with RJ Automation work. A project proposal may add details for the specific work you commission." sections={getSections(settings)} />;
}
