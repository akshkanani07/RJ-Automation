import { z } from "zod";

export const siteStatSchema = z.object({
  value: z.string().trim().min(1, "Enter a stat value.").max(40),
  label: z.string().trim().min(1, "Enter a stat label.").max(80),
});

export const siteStatsSchema = z.array(siteStatSchema).max(6, "Use six stats or fewer.");

export type SiteStat = z.infer<typeof siteStatSchema>;

export const sitePackageSchema = z.object({
  name: z.string().trim().min(1, "Enter a package name.").max(80),
  priceRange: z.string().trim().min(1, "Enter a starting range.").max(80).refine((value) => value.includes("₹"), "Include the ₹ symbol in the range."),
  description: z.string().trim().min(1, "Enter a short package description.").max(240),
  features: z.array(z.string().trim().min(1).max(120)).max(4, "Use four bullet points or fewer."),
  isPopular: z.boolean(),
});

export const sitePackagesSchema = z.array(sitePackageSchema).max(3, "Use three packages or fewer.").superRefine((packages, context) => {
  if (packages.filter((item) => item.isPopular).length > 1) {
    context.addIssue({
      code: "custom",
      message: "Only one package can be marked most chosen.",
    });
  }
});

export type SitePackage = z.infer<typeof sitePackageSchema>;
