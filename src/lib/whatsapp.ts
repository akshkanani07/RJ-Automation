import { site } from "@/lib/site";

export type WhatsAppInquiry = {
  type: "project" | "service" | "general" | "contact" | "estimate";
  projectTitle?: string;
  projectUrl?: string;
  serviceName?: string;
  industry?: string;
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  budget?: string;
  message?: string;
  estimate?: {
    monthlyHours: string;
    monthlyLaborValue: string;
    payback: string;
  };
};

function cleanLine(value?: string): string {
  return value?.trim().replace(/\s+/g, " ") ?? "";
}

function cleanMessage(value?: string): string {
  return value
    ?.replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 800) ?? "";
}

function buildMessage(input: WhatsAppInquiry): string {
  if (input.type === "project") {
    const title = cleanLine(input.projectTitle) || "a featured project";
    const industry = cleanLine(input.industry);
    const projectUrl = cleanLine(input.projectUrl);
    return [
      "Hello RJ Automation,",
      "",
      `I visited your website and I am interested in a project like *${title}*${industry ? ` (${industry})` : ""}.`,
      ...(projectUrl ? [`Project link: ${projectUrl}`] : []),
      "",
      "I would like to discuss my requirement and get a quote. Please let me know a suitable time for a call.",
      "",
      "Thank you.",
    ].join("\n");
  }

  if (input.type === "service") {
    const serviceName = cleanLine(input.serviceName) || "your automation";
    return [
      "Hello RJ Automation,",
      "",
      `I am interested in your *${serviceName}* service. I would like to know more about how it can automate my business work, the timeline and the pricing.`,
      "",
      "Thank you.",
    ].join("\n");
  }

  if (input.type === "contact") {
    const details = [
      ["Name", cleanLine(input.name)],
      ["Phone", cleanLine(input.phone)],
      ["Email", cleanLine(input.email)],
      ["Company", cleanLine(input.company)],
      ["Service", cleanLine(input.serviceName)],
      ["Budget", cleanLine(input.budget)],
    ].filter((entry): entry is [string, string] => Boolean(entry[1]));
    const message = cleanMessage(input.message);
    return [
      "Hello RJ Automation,",
      "",
      "*New inquiry from your website*",
      "",
      ...details.map(([label, value]) => `*${label}:* ${value}`),
      "",
      "*Requirement:*",
      message,
      "",
      "Please get back to me at your earliest convenience.",
      "",
      "Thank you.",
    ].join("\n");
  }

  if (input.type === "estimate") {
    const estimate = input.estimate;
    if (!estimate) throw new Error("An estimate is required for an estimate inquiry.");
    return [
      "Hello RJ Automation,",
      "",
      "*Automation estimate* (based on my assumptions, not a promised result)",
      "",
      `*Estimated monthly time recovered:* ${cleanLine(estimate.monthlyHours)} hours`,
      `*Estimated monthly labor value:* ${cleanLine(estimate.monthlyLaborValue)}`,
      `*Estimated setup payback:* ${cleanLine(estimate.payback)}`,
      "",
      "Could we discuss whether these assumptions fit my workflow?",
      "",
      "Thank you.",
    ].join("\n");
  }

  return [
    "Hello RJ Automation,",
    "",
    "I found your website and I would like to discuss automating some of my business processes. Could we connect for a quick call?",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildWhatsAppLink(input: WhatsAppInquiry): string {
  const number = site.whatsappNumber.replace(/\D/g, "");
  if (!number) throw new Error("NEXT_PUBLIC_WHATSAPP_NUMBER must be configured.");
  return `https://wa.me/${number}?text=${encodeURIComponent(buildMessage(input))}`;
}
