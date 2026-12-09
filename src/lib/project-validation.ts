import { z } from "zod";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function safeAssetUrl(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/uploads/") && !value.includes("..")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export const projectInputSchema = z.object({
  id: z.string().cuid().optional(),
  title: z.string().trim().min(3).max(140),
  slug: z.string().trim().min(3).max(160).regex(slugPattern, "Use lowercase letters, numbers, and hyphens."),
  industry: z.string().trim().min(2).max(80),
  description: z.string().trim().min(20).max(260),
  coverImage: z.string().trim().max(500).optional().default(""),
  problem: z.string().trim().min(20).max(6000),
  solution: z.string().trim().min(20).max(6000),
  resultHeadline: z.string().trim().min(3).max(140),
  resultDetails: z.string().trim().min(10).max(3000),
  tools: z.array(z.string().trim().min(1).max(60)).min(1).max(20),
  demoVideoUrl: z.string().trim().max(500).optional().default(""),
  screenshots: z.array(z.string().trim().max(500)).max(12),
  featured: z.boolean(),
  isSample: z.boolean().default(false),
  status: z.enum(["draft", "published"]),
  projectDate: z.iso.date(),
}).superRefine((project, context) => {
  if (project.coverImage && !safeAssetUrl(project.coverImage)) {
    context.addIssue({ code: "custom", path: ["coverImage"], message: "Use an HTTPS URL or a local /uploads/ path." });
  }
  if (project.demoVideoUrl && !safeAssetUrl(project.demoVideoUrl)) {
    context.addIssue({ code: "custom", path: ["demoVideoUrl"], message: "Use an HTTPS URL." });
  }
  project.screenshots.forEach((screenshot, index) => {
    if (!safeAssetUrl(screenshot)) {
      context.addIssue({ code: "custom", path: ["screenshots", index], message: "Use an HTTPS URL or a local /uploads/ path." });
    }
  });
});

export type ProjectInput = z.infer<typeof projectInputSchema>;
