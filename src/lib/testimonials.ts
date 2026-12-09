import "server-only";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export type PublishedTestimonial = {
  id: string;
  name: string;
  quote: string;
};

export async function getPublishedTestimonials(): Promise<PublishedTestimonial[]> {
  if (!process.env.DATABASE_URL) return [];
  await connection();
  try {
    return await prisma.testimonial.findMany({
      where: { published: true, approvedByClient: true },
      select: { id: true, name: true, quote: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (error: unknown) {
    console.error("Could not load client-approved testimonials.", error);
    return [];
  }
}
