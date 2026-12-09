import "server-only";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export type PublishedInsight = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
};

export async function getPublishedInsights(): Promise<PublishedInsight[]> {
  if (!process.env.DATABASE_URL) return [];
  await connection();
  try {
    return await prisma.insightPost.findMany({
      where: { published: true, publishedAt: { not: null } },
      orderBy: [{ publishedAt: "desc" }, { updatedAt: "desc" }],
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        content: true,
        seoTitle: true,
        seoDescription: true,
        publishedAt: true,
        updatedAt: true,
      },
    });
  } catch (error: unknown) {
    console.error("Could not load published insights.", error);
    return [];
  }
}

export async function getPublishedInsightBySlug(slug: string): Promise<PublishedInsight | null> {
  if (!process.env.DATABASE_URL) return null;
  await connection();
  try {
    return await prisma.insightPost.findFirst({
      where: { slug, published: true, publishedAt: { not: null } },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        content: true,
        seoTitle: true,
        seoDescription: true,
        publishedAt: true,
        updatedAt: true,
      },
    });
  } catch (error: unknown) {
    console.error("Could not load the requested published insight.", error);
    return null;
  }
}
