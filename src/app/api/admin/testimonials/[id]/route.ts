import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { authorizeAdminMutation } from "@/lib/admin-api";
import { testimonialInputSchema } from "@/lib/admin-content-schemas";
import { prisma } from "@/lib/prisma";
import { readJsonBody } from "@/lib/request-security";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: RouteContext) {
  const denied = await authorizeAdminMutation(request, "admin-testimonials");
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Testimonials need a configured PostgreSQL database." }, { status: 503 });
  }
  const { id } = await context.params;
  if (!z.string().cuid().safeParse(id).success) return NextResponse.json({ error: "Invalid testimonial ID." }, { status: 400 });
  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = testimonialInputSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check testimonial details." }, { status: 400 });
  }
  try {
    const result = await prisma.testimonial.updateMany({ where: { id }, data: parsed.data });
    if (!result.count) return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
    revalidatePath("/");
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Could not update testimonial.", error);
    return NextResponse.json({ error: "The testimonial could not be updated." }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const denied = await authorizeAdminMutation(request, "admin-testimonials");
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Testimonials need a configured PostgreSQL database." }, { status: 503 });
  }
  const { id } = await context.params;
  if (!z.string().cuid().safeParse(id).success) return NextResponse.json({ error: "Invalid testimonial ID." }, { status: 400 });
  try {
    const result = await prisma.testimonial.deleteMany({ where: { id } });
    if (!result.count) return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
    revalidatePath("/");
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Could not delete testimonial.", error);
    return NextResponse.json({ error: "The testimonial could not be deleted." }, { status: 500 });
  }
}
