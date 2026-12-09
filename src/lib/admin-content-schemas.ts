import { z } from "zod";
import { sitePackagesSchema, siteStatsSchema } from "@/lib/site-settings-schema";

export const inquiryStatusSchema = z.enum(["NEW", "CONTACTED", "CLOSED"]);

export const inquiryUpdateSchema = z.object({
  status: inquiryStatusSchema,
  notes: z.string().trim().max(5000, "Notes must be 5,000 characters or fewer."),
});

export const testimonialInputSchema = z.object({
  name: z.string().trim().min(1, "Enter the client name as it should appear.").max(100),
  quote: z.string().trim().min(10, "Add the client's feedback.").max(2000),
  approvedByClient: z.boolean(),
  published: z.boolean(),
}).refine((value) => !value.published || value.approvedByClient, {
  message: "Client approval is required before publishing.",
  path: ["approvedByClient"],
});

export const insightInputSchema = z.object({
  title: z.string().trim().min(3).max(140),
  slug: z.string().trim().min(3).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase, hyphen-separated URL slug."),
  excerpt: z.string().trim().min(10).max(300),
  content: z.string().trim().min(20).max(50000),
  seoTitle: z.string().trim().max(70).optional().default(""),
  seoDescription: z.string().trim().max(170).optional().default(""),
  published: z.boolean(),
});

export const publicSiteSettingsSchema = z.object({
  email: z.union([z.literal(""), z.string().trim().email().max(254)]),
  phone: z.string().trim().min(3).max(40),
  location: z.string().trim().min(2).max(120),
  workingHours: z.string().trim().min(2).max(120),
  aboutCopy: z.string().trim().min(20).max(1200),
  founderName: z.string().trim().min(2).max(100),
  founderRole: z.string().trim().min(2).max(120),
  stats: siteStatsSchema,
  packages: sitePackagesSchema,
});
