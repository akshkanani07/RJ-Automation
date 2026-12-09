import { z } from "zod";

export const siteStatSchema = z.object({
  value: z.string().trim().min(1, "Enter a stat value.").max(40),
  label: z.string().trim().min(1, "Enter a stat label.").max(80),
});

export const siteStatsSchema = z.array(siteStatSchema).max(6, "Use six stats or fewer.");

export type SiteStat = z.infer<typeof siteStatSchema>;
