import { track } from "@vercel/analytics";

export type WhatsAppInquiryType = "general" | "project" | "service" | "contact" | "estimate";
export type CallIntentSource = "header" | "mobile_menu" | "hero" | "home_faq" | "final_cta" | "service_detail";

export function trackWhatsAppInquiryStarted(inquiryType: WhatsAppInquiryType): void {
  track("whatsapp_inquiry_started", { inquiry_type: inquiryType });
}

export function trackCallIntent(source: CallIntentSource): void {
  track("book_call_clicked", { source });
}
