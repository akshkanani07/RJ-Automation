import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projectInputSchema } from "@/lib/project-validation";
import { revalidateProjectPages } from "@/lib/revalidate-projects";
import { isSameOriginRequest, readJsonBody } from "@/lib/request-security";
import { z } from "zod";
import { Prisma } from "@prisma/client";

function projectWriteError(error: unknown, action: string) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return NextResponse.json({ error: "That project URL is already in use. Choose a different slug." }, { status: 409 });
    }
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Project not found. Refresh the dashboard and try again." }, { status: 404 });
    }
  }
  console.error(`Could not ${action} project.`, error);
  return NextResponse.json({ error: "The project could not be saved. Please try again." }, { status: 500 });
}

function unauthorized() {
  return NextResponse.json({ error: "Owner authentication is required." }, { status: 401 });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "This request could not be verified." }, { status: 403 });
  if (!await getAdminSession()) return unauthorized();
  const body = await readJsonBody(request, 128 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = projectInputSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check project fields and try again." }, { status: 400 });
  }
  const project = parsed.data;
  if (project.id) return NextResponse.json({ error: "A new project cannot include an ID." }, { status: 400 });
  try {
    const created = await prisma.project.create({
      data: {
        title: project.title,
        slug: project.slug,
        industry: project.industry,
        description: project.description,
        coverImage: project.coverImage || null,
        problem: project.problem,
        solution: project.solution,
        resultHeadline: project.resultHeadline,
        resultDetails: project.resultDetails,
        tools: project.tools,
        demoVideoUrl: project.demoVideoUrl || null,
        screenshots: project.screenshots,
        featured: project.featured,
        published: project.status === "published",
        isSample: project.isSample,
        projectDate: new Date(`${project.projectDate}T00:00:00.000Z`),
      },
    });
    revalidateProjectPages([created.slug]);
    return NextResponse.json({ success: true, id: created.id }, { status: 201 });
  } catch (error: unknown) {
    return projectWriteError(error, "create");
  }
}

export async function PUT(request: Request) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "This request could not be verified." }, { status: 403 });
  if (!await getAdminSession()) return unauthorized();
  const body = await readJsonBody(request, 128 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = projectInputSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check project fields and try again." }, { status: 400 });
  }
  const project = parsed.data;
  if (!project.id) return NextResponse.json({ error: "Project ID is required." }, { status: 400 });
  try {
    const existing = await prisma.project.findUnique({
      where: { id: project.id },
      select: { slug: true },
    });
    if (!existing) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    const updated = await prisma.project.update({
      where: { id: project.id },
      data: {
        title: project.title,
        slug: project.slug,
        industry: project.industry,
        description: project.description,
        coverImage: project.coverImage || null,
        problem: project.problem,
        solution: project.solution,
        resultHeadline: project.resultHeadline,
        resultDetails: project.resultDetails,
        tools: project.tools,
        demoVideoUrl: project.demoVideoUrl || null,
        screenshots: project.screenshots,
        featured: project.featured,
        published: project.status === "published",
        isSample: project.isSample,
        projectDate: new Date(`${project.projectDate}T00:00:00.000Z`),
      },
    });
    revalidateProjectPages([existing.slug, updated.slug]);
    return NextResponse.json({ success: true, id: updated.id });
  } catch (error: unknown) {
    return projectWriteError(error, "update");
  }
}

const mutationSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("delete"), id: z.string().cuid() }),
  z.object({ action: z.literal("published"), id: z.string().cuid(), value: z.boolean() }),
  z.object({ action: z.literal("featured"), id: z.string().cuid(), value: z.boolean() }),
]);

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "This request could not be verified." }, { status: 403 });
  if (!await getAdminSession()) return unauthorized();
  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = mutationSchema.safeParse(body.value);
  if (!parsed.success) return NextResponse.json({ error: "Invalid project action." }, { status: 400 });

  try {
    const existing = await prisma.project.findUnique({
      where: { id: parsed.data.id },
      select: { slug: true },
    });
    if (!existing) return NextResponse.json({ error: "Project not found." }, { status: 404 });

    if (parsed.data.action === "delete") {
      await prisma.project.delete({ where: { id: parsed.data.id } });
    } else {
      await prisma.project.update({
        where: { id: parsed.data.id },
        data: { [parsed.data.action]: parsed.data.value },
      });
    }
    revalidateProjectPages([existing.slug]);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    return projectWriteError(error, parsed.data.action);
  }
}
