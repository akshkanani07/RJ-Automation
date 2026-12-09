import { track } from "@vercel/analytics";

export type WhatsAppInquiryType = "general" | "project" | "service" | "contact";
export type CallIntentSource = "header" | "mobile_menu" | "hero" | "final_cta" | "service_detail";

export function trackWhatsAppInquiryStarted(inquiryType: WhatsAppInquiryType): void {
  track("whatsapp_inquiry_started", { inquiry_type: inquiryType });
}

export function trackCallIntent(source: CallIntentSource): void {
  track("book_call_clicked", { source });
}
