import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { authorizeAdminMutation } from "@/lib/admin-api";
import { insightInputSchema } from "@/lib/admin-content-schemas";
import { prisma } from "@/lib/prisma";
import { readJsonBody } from "@/lib/request-security";

export async function POST(request: Request) {
  const denied = await authorizeAdminMutation(request, "admin-posts");
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Insights need a configured PostgreSQL database." }, { status: 503 });
  }
  const body = await readJsonBody(request, 64 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = insightInputSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check insight fields." }, { status: 400 });
  }
  try {
    const post = await prisma.insightPost.create({
      data: {
        ...parsed.data,
        seoTitle: parsed.data.seoTitle || null,
        seoDescription: parsed.data.seoDescription || null,
        publishedAt: parsed.data.published ? new Date() : null,
      },
    });
    revalidatePath("/insights");
    revalidatePath("/sitemap.xml");
    if (post.published) revalidatePath(`/insights/${post.slug}`);
    return NextResponse.json({ success: true, id: post.id }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ error: "That insight URL is already in use." }, { status: 409 });
    }
    console.error("Could not create insight post.", error);
    return NextResponse.json({ error: "The insight could not be saved." }, { status: 500 });
  }
}
