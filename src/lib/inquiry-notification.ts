import "server-only";
import type { ContactFormData } from "@/lib/contact-schema";
import { site } from "@/lib/site";

export type InquiryNotificationResult =
  | { status: "sent" }
  | { status: "skipped" }
  | { status: "failed"; error: string };

export async function sendInquiryNotification(
  inquiry: ContactFormData,
): Promise<InquiryNotificationResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const from = process.env.RESEND_FROM_EMAIL?.trim() ?? "";
  const to = process.env.CONTACT_NOTIFICATION_EMAIL?.trim() || site.email;

  if (!apiKey && !from) return { status: "skipped" };
  if (!apiKey || !from || !to) {
    return {
      status: "failed",
      error: "Set RESEND_API_KEY and RESEND_FROM_EMAIL together.",
    };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      ...(inquiry.email ? { replyTo: inquiry.email } : {}),
      subject: "New RJ Automation website inquiry",
      text: [
        "A visitor submitted the RJ Automation inquiry form.",
        "",
        `Name: ${inquiry.name}`,
        `Phone: ${inquiry.phone}`,
        ...(inquiry.email ? [`Email: ${inquiry.email}`] : []),
        ...(inquiry.company ? [`Company: ${inquiry.company}`] : []),
        `Service: ${inquiry.service}`,
        ...(inquiry.budget ? [`Budget: ${inquiry.budget}`] : []),
        "",
        "Requirement:",
        inquiry.message,
      ].join("\n"),
    });

    if (result.error) {
      return { status: "failed", error: result.error.message };
    }

    return { status: "sent" };
  } catch (error: unknown) {
    return {
      status: "failed",
      error: error instanceof Error ? error.message : "The notification request failed.",
    };
  }
}
