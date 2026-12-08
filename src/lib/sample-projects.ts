export type ProjectRecord = {
  id: string;
  title: string;
  slug: string;
  industry: string;
  description: string;
  coverImage: string | null;
  problem: string;
  solution: string;
  resultHeadline: string;
  resultDetails: string;
  tools: string[];
  demoVideoUrl: string | null;
  screenshots: string[];
  featured: boolean;
  published: boolean;
  isSample: boolean;
  projectDate: string;
};

export const sampleProjects: ProjectRecord[] = [
  {
    id: "sample-jewellery",
    title: "A calmer order desk for a lab-grown jewellery studio",
    slug: "jewellery-order-operations",
    industry: "JEWELLERY & E-COMMERCE",
    description: "Connected Shopify orders, production updates, and customer messages into one dependable flow.",
    coverImage: null,
    problem: "Order details lived across Shopify, spreadsheets, and chat threads. Staff re-entered information by hand and customers had to ask for status updates.",
    solution: "A workflow now copies verified order data into a production board, flags missing customisation details for a person to review, and prepares status messages for approval before they are sent.",
    resultHeadline: "A clearer order-to-production handoff",
    resultDetails: "Illustrative starter case study. Replace this sample with verified project details and approved outcome metrics before presenting it as client work.",
    tools: ["Shopify", "n8n", "Google Sheets", "WhatsApp API"],
    demoVideoUrl: null,
    screenshots: [],
    featured: true,
    published: true,
    isSample: true,
    projectDate: "2025-11-18",
  },
  {
    id: "sample-bakery",
    title: "From bakery catalogue to WhatsApp orders",
    slug: "bakery-catalogue-whatsapp",
    industry: "FOOD & HOSPITALITY",
    description: "Made the weekly menu easy to browse and gave every enquiry a reliable route to the right person.",
    coverImage: null,
    problem: "The bakery shared its catalogue manually and staff repeatedly answered questions about availability, pickup windows, and ingredients.",
    solution: "A lightweight catalogue flow presents current products, collects order preferences, and sends a structured summary to the bakery team. Staff confirm stock and final details before an order is accepted.",
    resultHeadline: "A smoother menu-to-enquiry journey",
    resultDetails: "Illustrative starter case study. Replace this sample with verified project details and approved outcome metrics before presenting it as client work.",
    tools: ["WhatsApp API", "Make", "Google Sheets"],
    demoVideoUrl: null,
    screenshots: [],
    featured: true,
    published: true,
    isSample: true,
    projectDate: "2025-09-04",
  },
  {
    id: "sample-diamond",
    title: "A live stock view for a diamond trading desk",
    slug: "diamond-stock-platform",
    industry: "DIAMOND & WHOLESALE",
    description: "Turned scattered inventory files into a searchable stock view with cleaner update routines.",
    coverImage: null,
    problem: "Stock changes arrived in multiple spreadsheets, making it difficult for sales to trust the latest availability or answer a buyer quickly.",
    solution: "A small internal platform imports and validates inventory updates, highlights conflicting records, and lets the team search by the attributes they use every day.",
    resultHeadline: "One clearer view of available stock",
    resultDetails: "Illustrative starter case study. Replace this sample with verified project details and approved outcome metrics before presenting it as client work.",
    tools: ["Next.js", "PostgreSQL", "Prisma", "OpenAI"],
    demoVideoUrl: null,
    screenshots: [],
    featured: true,
    published: true,
    isSample: true,
    projectDate: "2025-06-22",
  },
  {
    id: "sample-travel",
    title: "A follow-up system for a growing travel operator",
    slug: "travel-operator-crm",
    industry: "TRAVEL & SERVICES",
    description: "Captured enquiries in one place and helped the team follow up with the right context.",
    coverImage: null,
    problem: "Trip enquiries came through forms, email, and messaging. Follow-ups depended on memory, and useful customer preferences were easy to miss.",
    solution: "New enquiries are normalised into the CRM, assigned with a clear owner, and paired with a reminder. AI drafts a concise trip brief for a human to review before sending.",
    resultHeadline: "More consistent enquiry follow-up",
    resultDetails: "Illustrative starter case study. Replace this sample with verified project details and approved outcome metrics before presenting it as client work.",
    tools: ["HubSpot", "Make", "OpenAI", "Gmail"],
    demoVideoUrl: null,
    screenshots: [],
    featured: true,
    published: true,
    isSample: true,
    projectDate: "2025-03-10",
  },
];
