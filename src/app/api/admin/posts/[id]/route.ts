import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { authorizeAdminMutation } from "@/lib/admin-api";
import { insightInputSchema } from "@/lib/admin-content-schemas";
import { prisma } from "@/lib/prisma";
import { readJsonBody } from "@/lib/request-security";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: RouteContext) {
  const denied = await authorizeAdminMutation(request, "admin-posts");
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Insights need a configured PostgreSQL database." }, { status: 503 });
  }
  const { id } = await context.params;
  if (!z.string().cuid().safeParse(id).success) return NextResponse.json({ error: "Invalid insight ID." }, { status: 400 });
  const body = await readJsonBody(request, 64 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = insightInputSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check insight fields." }, { status: 400 });
  }
  try {
    const existing = await prisma.insightPost.findUnique({ where: { id }, select: { slug: true, published: true, publishedAt: true } });
    if (!existing) return NextResponse.json({ error: "Insight not found." }, { status: 404 });
    const publishedAt = parsed.data.published
      ? existing.published && existing.publishedAt ? existing.publishedAt : new Date()
      : null;
    const post = await prisma.insightPost.update({
      where: { id },
      data: {
        ...parsed.data,
        seoTitle: parsed.data.seoTitle || null,
        seoDescription: parsed.data.seoDescription || null,
        publishedAt,
      },
    });
    revalidatePath("/insights");
    revalidatePath("/sitemap.xml");
    revalidatePath(`/insights/${existing.slug}`);
    revalidatePath(`/insights/${post.slug}`);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ error: "That insight URL is already in use." }, { status: 409 });
    }
    console.error("Could not update insight post.", error);
    return NextResponse.json({ error: "The insight could not be updated." }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const denied = await authorizeAdminMutation(request, "admin-posts");
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Insights need a configured PostgreSQL database." }, { status: 503 });
  }
  const { id } = await context.params;
  if (!z.string().cuid().safeParse(id).success) return NextResponse.json({ error: "Invalid insight ID." }, { status: 400 });
  try {
    const post = await prisma.insightPost.findUnique({ where: { id }, select: { slug: true } });
    if (!post) return NextResponse.json({ error: "Insight not found." }, { status: 404 });
    await prisma.insightPost.delete({ where: { id } });
    revalidatePath("/insights");
    revalidatePath("/sitemap.xml");
    revalidatePath(`/insights/${post.slug}`);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Could not delete insight post.", error);
    return NextResponse.json({ error: "The insight could not be deleted." }, { status: 500 });
  }
}
