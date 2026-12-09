export const site = {
  name: "RJ Automation",
  shortName: "RJ",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Practical AI and workflow automation for growing businesses. Thoughtful systems, built and supported by one hands-on automation partner.",
  aboutCopy:
    "I help growing businesses connect their tools, put AI to practical work, and make repetitive operations feel lighter—with systems your team can understand and own.",
  areaServed: "India",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+91 6351770741",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "916351770741",
  location: process.env.NEXT_PUBLIC_LOCATION ?? "Based in India · working remotely",
  workingHours: process.env.NEXT_PUBLIC_WORKING_HOURS ?? "Monday–Friday · 10:00–18:00 IST",
  calUrl: process.env.NEXT_PUBLIC_CAL_URL ?? "",
  socialLinks: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "", short: "in" },
    { label: "GitHub", href: process.env.NEXT_PUBLIC_GITHUB_URL ?? "", short: "gh" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "", short: "ig" },
    { label: "X", href: process.env.NEXT_PUBLIC_X_URL ?? "", short: "x" },
  ],
  tools: ["n8n", "Make", "Zapier", "OpenAI", "Google Sheets", "WhatsApp API", "Shopify"],
  stats: [
    { value: "One", label: "direct point of contact" },
    { value: "5 steps", label: "from first call to handover" },
    { value: "Your stack", label: "connected, not replaced" },
  ],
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
    description: "Move information between the tools you already use, without the copy-paste routine.",
    icon: "workflow",
    tools: ["n8n", "Make", "Zapier"],
  },
  {
    title: "AI assistants & chatbots",
    description: "Give customers and teammates useful answers grounded in your own knowledge.",
    icon: "bot",
    tools: ["OpenAI", "Knowledge bases", "Web chat"],
  },
  {
    title: "WhatsApp & email",
    description: "Send timely updates, follow up on leads, and keep conversations connected to your workflow.",
    icon: "message",
    tools: ["WhatsApp API", "Email", "CRM"],
  },
  {
    title: "Lead capture & qualification",
    description: "Collect enquiries from every channel, enrich the details, and route the right next step.",
    icon: "target",
    tools: ["Forms", "CRM", "AI"],
  },
  {
    title: "Data & spreadsheet automation",
    description: "Clean, reconcile, and report on repetitive data tasks with safeguards and a clear audit trail.",
    icon: "table",
    tools: ["Google Sheets", "Excel", "APIs"],
  },
  {
    title: "CRM & ERP integration",
    description: "Keep customer, order, and operations records in sync across the systems that matter.",
    icon: "layers",
    tools: ["HubSpot", "Zoho", "Custom APIs"],
  },
  {
    title: "Custom internal tools",
    description: "A focused web app when a spreadsheet is no longer enough—but a large platform is too much.",
    icon: "code",
    tools: ["Next.js", "PostgreSQL", "Prisma"],
  },
] as const;

export const processSteps = [
  { number: "01", title: "Discover", description: "We map the real work, the people involved, and where time or context gets lost." },
  { number: "02", title: "Plan", description: "You get a clear scope, practical recommendation, and a view of risks before anything is built." },
  { number: "03", title: "Build", description: "I connect your tools in small, observable steps—with sensible fallbacks and human review." },
  { number: "04", title: "Test", description: "We run real scenarios, check edge cases, and make sure errors are visible rather than hidden." },
  { number: "05", title: "Handover", description: "You receive documentation, access, and a walkthrough. Ongoing support is available if you need it." },
] as const;
