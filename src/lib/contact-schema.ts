import { z } from "zod";

const indianMobilePattern = /^(?:\+?91)?[6-9]\d{9}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.union([
    z.string().trim().email("Enter a valid email address.").max(254),
    z.literal(""),
  ]).default(""),
  phone: z.string().trim().min(1, "Please enter your Indian mobile number.").max(20).refine(
    (value) => indianMobilePattern.test(value.replace(/[\s()-]/g, "")),
    "Enter a valid Indian mobile number.",
  ),
  company: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().min(1, "Choose the area you need help with.").max(100),
  budget: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(20, "Add a little more detail (at least 20 characters).").max(3000),
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactFormData = z.output<typeof contactSchema>;
