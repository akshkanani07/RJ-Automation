import assert from "node:assert/strict";
import test from "node:test";
import {
  inquiryUpdateSchema,
  insightInputSchema,
  publicSiteSettingsSchema,
  testimonialInputSchema,
} from "../src/lib/admin-content-schemas";
import {
  defaultPublicSiteSettings,
  resolvePublicSiteSettings,
} from "../src/lib/site-settings-defaults";
import { DEFAULT_CONTACT_EMAIL } from "../src/lib/site";

test("testimonial publishing requires explicit client approval", () => {
  const draft = testimonialInputSchema.safeParse({
    name: "Client Name",
    quote: "A real client-approved quote with enough detail.",
    approvedByClient: false,
    published: false,
  });
  const unapprovedPublish = testimonialInputSchema.safeParse({
    name: "Client Name",
    quote: "A real client-approved quote with enough detail.",
    approvedByClient: false,
    published: true,
  });
  const approvedPublish = testimonialInputSchema.safeParse({
    name: "Client Name",
    quote: "A real client-approved quote with enough detail.",
    approvedByClient: true,
    published: true,
  });

  assert.equal(draft.success, true);
  assert.equal(unapprovedPublish.success, false);
  assert.equal(approvedPublish.success, true);
});

test("public site content falls back to configured defaults for empty DB values", () => {
  assert.equal(DEFAULT_CONTACT_EMAIL, "rabadiyajeet70741@gmail.com");
  assert.equal(defaultPublicSiteSettings.founderName, "Mr. Jeet Rabadiya");
  assert.equal(defaultPublicSiteSettings.founderRole, "Founder & Automation Partner");
  assert.deepEqual(defaultPublicSiteSettings.packages, []);
  assert.deepEqual(resolvePublicSiteSettings(null), defaultPublicSiteSettings);
  assert.deepEqual(resolvePublicSiteSettings({
    contactEmail: "",
    phone: "  ",
    location: null,
    workingHours: "",
    aboutCopy: null,
    founderName: null,
    founderRole: "",
    stats: null,
    packages: null,
  }), defaultPublicSiteSettings);
});

test("public site content uses saved values without changing their text", () => {
  const resolved = resolvePublicSiteSettings({
    contactEmail: "owner@example.com",
    phone: "+91 9876543210",
    location: "Ahmedabad, India",
    workingHours: "Weekdays, 10am–6pm",
    aboutCopy: "I build careful systems for growing teams.",
    founderName: "Founder Example",
    founderRole: "Automation Partner",
    stats: [{ value: "One", label: "direct point of contact" }],
    packages: [{
      name: "Workflow starter",
      priceRange: "₹ 10,000–₹ 20,000",
      description: "A focused first automation.",
      features: ["Process map", "Tested workflow"],
      isPopular: true,
    }],
  });

  assert.equal(resolved.email, "owner@example.com");
  assert.equal(resolved.phone, "+91 9876543210");
  assert.equal(resolved.location, "Ahmedabad, India");
  assert.equal(resolved.workingHours, "Weekdays, 10am–6pm");
  assert.equal(resolved.aboutCopy, "I build careful systems for growing teams.");
  assert.equal(resolved.founderName, "Founder Example");
  assert.equal(resolved.founderRole, "Automation Partner");
  assert.deepEqual(resolved.stats, [{ value: "One", label: "direct point of contact" }]);
  assert.equal(resolved.packages[0]?.name, "Workflow starter");
});

test("service package settings require rupee ranges, cap bullets, and allow one highlighted option", () => {
  const packageItem = {
    name: "Workflow starter",
    priceRange: "₹ 10,000–₹ 20,000",
    description: "A focused first automation.",
    features: ["Process map", "Tested workflow"],
    isPopular: true,
  };
  const baseSettings = {
    email: "",
    phone: "+91 9876543210",
    location: "India",
    workingHours: "Weekdays",
    aboutCopy: "I build careful systems for growing teams.",
    founderName: "Mr. Jeet Rabadiya",
    founderRole: "Founder & Automation Partner",
    stats: [],
  };

  assert.equal(publicSiteSettingsSchema.safeParse({ ...baseSettings, packages: [packageItem] }).success, true);
  assert.equal(publicSiteSettingsSchema.safeParse({
    ...baseSettings,
    packages: [{ ...packageItem, priceRange: "10,000–20,000" }],
  }).success, false);
  assert.equal(publicSiteSettingsSchema.safeParse({
    ...baseSettings,
    packages: [{ ...packageItem, features: ["one", "two", "three", "four", "five"] }],
  }).success, false);
  assert.equal(publicSiteSettingsSchema.safeParse({
    ...baseSettings,
    packages: [packageItem, { ...packageItem, name: "Another option" }],
  }).success, false);
});

test("inquiry notes and insight drafts are validated", () => {
  assert.equal(inquiryUpdateSchema.safeParse({ status: "CONTACTED", notes: "Call next week." }).success, true);
  assert.equal(inquiryUpdateSchema.safeParse({ status: "WAITING", notes: "" }).success, false);
  assert.equal(insightInputSchema.safeParse({
    title: "Practical automation",
    slug: "practical-automation",
    excerpt: "A practical overview of building dependable automations.",
    content: "## Start with the process\n\nWrite the workflow down before choosing a tool.",
    seoTitle: "",
    seoDescription: "",
    published: false,
  }).success, true);
});
