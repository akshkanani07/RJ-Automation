import assert from "node:assert/strict";
import { test } from "node:test";
import { site } from "../src/lib/site";
import { buildWhatsAppLink } from "../src/lib/whatsapp";

test("project inquiries include the selected case study and encode the complete message", () => {
  const link = new URL(buildWhatsAppLink({
    type: "project",
    projectTitle: "Order updates",
    projectUrl: "https://example.com/work/order-updates",
    industry: "E-commerce",
  }));
  const message = link.searchParams.get("text");

  assert.equal(link.origin, "https://wa.me");
  assert.equal(link.pathname, `/${site.whatsappNumber.replace(/\D/g, "")}`);
  assert.ok(message);
  assert.match(message, /\*Order updates\* \(E-commerce\)/);
  assert.match(message, /Project link: https:\/\/example\.com\/work\/order-updates/);
  assert.match(message, /Please let me know a suitable time for a call\./);
});

test("contact messages normalize visitor input and omit blank optional details", () => {
  const link = new URL(buildWhatsAppLink({
    type: "contact",
    name: "  Ana   Shah ",
    phone: "+91 98765 43210",
    serviceName: "  AI   automation ",
    message: "  Connect\r\n\n order updates  ",
  }));
  const message = link.searchParams.get("text");

  assert.ok(message);
  assert.match(message, /\*Name:\* Ana Shah/);
  assert.match(message, /\*Service:\* AI automation/);
  assert.doesNotMatch(message, /\*Company:\*|\*Email:\*|\*Budget:\*/);
  assert.match(message, /\*Requirement:\*\nConnect\n\norder updates/);
});

test("contact requirement text is capped before it is added to the message", () => {
  const link = new URL(buildWhatsAppLink({
    type: "contact",
    name: "Ana",
    phone: "9876543210",
    message: "x".repeat(900),
  }));
  const message = link.searchParams.get("text");
  const requirement = message?.match(/\*Requirement:\*\n([\s\S]*?)\n\nPlease get back/)?.[1];

  assert.equal(requirement?.length, 800);
});

test("ROI WhatsApp messages include computed values with estimate labels", () => {
  const link = new URL(buildWhatsAppLink({
    type: "estimate",
    estimate: {
      monthlyHours: "18.2",
      monthlyLaborValue: "₹9,100",
      payback: "8.5 months",
    },
  }));
  const message = link.searchParams.get("text");

  assert.ok(message);
  assert.match(message, /Automation estimate/);
  assert.match(message, /\*Estimated monthly time recovered:\* 18\.2 hours/);
  assert.match(message, /\*Estimated monthly labor value:\* ₹9,100/);
  assert.match(message, /\*Estimated setup payback:\* 8\.5 months/);
  assert.match(message, /not a promised result/);
});
