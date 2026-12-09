import type { SiteStat } from "@/lib/site-settings-schema";

export const DEFAULT_CONTACT_EMAIL = "rabadiyajeet70741@gmail.com";

export const site = {
  name: "RJ Automation",
  shortName: "RJ",
  founderName: "Mr. Jeet Rabadiya",
  founderRole: "Founder & Automation Partner",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Practical AI and workflow automation for growing businesses. Thoughtful systems, built and supported by one hands-on automation partner.",
  aboutCopy:
    "I care about making automation clear and dependable: useful for the people doing the work, honest about its limits, and documented well enough to hand over.",
  areaServed: "India",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL,
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+91 6351770741",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "916351770741",
  location: process.env.NEXT_PUBLIC_LOCATION ?? "Based in India · working remotely",
  workingHours: process.env.NEXT_PUBLIC_WORKING_HOURS ?? "Monday–Friday · 10:00–18:00 IST",
  calUrl: process.env.NEXT_PUBLIC_CAL_URL?.trim() ?? "",
  socialLinks: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "" },
    { label: "GitHub", href: process.env.NEXT_PUBLIC_GITHUB_URL ?? "" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "" },
    { label: "X", href: process.env.NEXT_PUBLIC_X_URL ?? "" },
  ],
  tools: ["n8n", "Make", "Zapier", "OpenAI", "Google Sheets", "WhatsApp API", "Shopify"],
  stats: [
    { value: "One", label: "direct point of contact" },
    { value: "5 steps", label: "from first call to handover" },
    { value: "Your stack", label: "connected, not replaced" },
  ] satisfies readonly SiteStat[],
} as const;

export const navigation = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#process" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceList = [
  {
    title: "Workflow automation",
    slug: "workflow-automation",
    description: "Move information between the tools you already use, without the copy-paste routine.",
    detail: "Connect the repeated steps between forms, spreadsheets, CRMs, and operational tools. Each workflow is scoped around a clear trigger, validated data, useful exception handling, and a handover your team can follow.",
    whoFor: "Teams that repeat the same updates, approvals, or handoffs across more than one tool.",
    outcomes: ["Fewer repetitive updates and manual handoffs", "More consistent information across connected tools", "Visible alerts when a step needs human attention"],
    deliverables: ["A map of the current process and its edge cases", "A tested automation with failure paths and monitoring", "A walkthrough and practical maintenance notes"],
    icon: "workflow",
    tools: ["n8n", "Make", "Zapier"],
  },
  {
    title: "AI assistants & chatbots",
    slug: "ai-assistants-chatbots",
    description: "Give customers and teammates useful answers grounded in your own knowledge.",
    detail: "Create focused assistants for customer questions or internal knowledge retrieval. The work includes choosing an appropriate source of truth, testing answer quality, setting clear limits, and routing uncertain or sensitive cases to a person.",
    whoFor: "Teams with repeat questions or approved reference material, who want a clear route to human help.",
    outcomes: ["Answers grounded in the content you approve", "A clear handoff when the assistant is uncertain", "Human review around important decisions"],
    deliverables: ["A knowledge-source and risk review", "A focused assistant flow with fallback handling", "Test scenarios and guidance for keeping content current"],
    icon: "bot",
    tools: ["OpenAI", "Knowledge bases", "Web chat"],
  },
  {
    title: "WhatsApp & email",
    slug: "whatsapp-email-automation",
    description: "Send timely updates, follow up on leads, and keep conversations connected to your workflow.",
    detail: "Connect customer conversations to the systems that need to act on them. Automations can prepare timely notifications, route replies, and keep a useful follow-up trail while respecting provider rules, consent, and approved templates.",
    whoFor: "Businesses that coordinate enquiries, updates, or follow-ups across messaging and email.",
    outcomes: ["Timely updates with relevant context", "A structured follow-up trail for the owner", "Fewer messages sent without the right consent or review"],
    deliverables: ["A message and consent-flow review", "Provider-aware routing and notification setup", "Delivery checks and documented exception paths"],
    icon: "message",
    tools: ["WhatsApp API", "Email", "CRM"],
  },
  {
    title: "Lead capture & qualification",
    slug: "lead-capture-qualification",
    description: "Collect enquiries from every channel, enrich the details, and route the right next step.",
    detail: "Bring enquiries from forms and communication channels into a dependable process. Capture the information your team actually needs, apply transparent qualification rules, and assign a clear owner for the next step.",
    whoFor: "Teams handling enquiries from multiple channels that need consistent capture and clear next-step ownership.",
    outcomes: ["More consistent lead records across channels", "Useful context before the first conversation", "Clear ownership and next-step reminders"],
    deliverables: ["A field and routing plan based on your sales process", "Validated intake and qualification automation", "A review queue for incomplete or uncertain records"],
    icon: "target",
    tools: ["Forms", "CRM", "AI"],
  },
  {
    title: "Data & spreadsheet automation",
    slug: "data-spreadsheet-automation",
    description: "Clean, reconcile, and report on repetitive data tasks with safeguards and a clear audit trail.",
    detail: "Reduce routine spreadsheet work without hiding how values change. Build repeatable imports, validation, reconciliation, and reporting with checks that surface missing or unusual data before it causes downstream problems.",
    whoFor: "People who regularly clean, compare, import, or report on spreadsheet-based information.",
    outcomes: ["Less re-keying between spreadsheets and systems", "Repeatable data checks before updates are applied", "Reports that are easier to review and act on"],
    deliverables: ["A review of source formats and data quality risks", "Automated validation and transformation steps", "A run log and recovery process for exceptions"],
    icon: "table",
    tools: ["Google Sheets", "Excel", "APIs"],
  },
  {
    title: "CRM & ERP integration",
    slug: "crm-erp-integration",
    description: "Keep customer, order, and operations records in sync across the systems that matter.",
    detail: "Connect customer and operations systems around the records your business relies on. Define which system owns each field, how updates are reconciled, and how conflicts or unavailable APIs are brought to your attention.",
    whoFor: "Businesses that manage related records across a CRM, ERP, or other operational systems.",
    outcomes: ["Fewer mismatches across connected records", "Clear ownership for important data fields", "Visible recovery paths when an integration fails"],
    deliverables: ["An integration map and source-of-truth agreement", "A tested sync flow with validation and retries", "Operational notes for monitoring and troubleshooting"],
    icon: "layers",
    tools: ["HubSpot", "Zoho", "Custom APIs"],
  },
  {
    title: "Custom internal tools",
    slug: "custom-internal-tools",
    description: "A focused web app when a spreadsheet is no longer enough—but a large platform is too much.",
    detail: "Build a small, purpose-built application around one clear operational job. Keep the interface focused, access appropriate to each role, and data ownership understandable so the tool supports the process instead of becoming another black box.",
    whoFor: "Teams with a repeat internal task that no longer fits a spreadsheet but does not need a large platform.",
    outcomes: ["A focused workflow for the people doing the work", "Fewer workarounds across disconnected spreadsheets", "An understandable system your business can own"],
    deliverables: ["A lightweight workflow and access design", "A responsive application connected to agreed systems", "Testing, handover documentation, and next-step guidance"],
    icon: "code",
    tools: ["Next.js", "PostgreSQL", "Prisma"],
  },
] as const;

export const processSteps = [
  { number: "01", title: "Discover", description: "A shared map of the people, steps, and points of friction." },
  { number: "02", title: "Plan", description: "An agreed scope, tool fit, assumptions, and risks before building." },
  { number: "03", title: "Build", description: "A working version with validation, exception paths, and human review." },
  { number: "04", title: "Test", description: "Scenarios checked, with gaps and failure cases made visible." },
  { number: "05", title: "Handover", description: "A walkthrough, access, and practical notes for operating the workflow." },
] as const;
