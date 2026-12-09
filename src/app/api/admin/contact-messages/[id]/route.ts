import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAdminMutation } from "@/lib/admin-api";
import { inquiryUpdateSchema } from "@/lib/admin-content-schemas";
import { prisma } from "@/lib/prisma";
import { readJsonBody } from "@/lib/request-security";

type RouteContext = { params: Promise<{ id: string }> };

async function getValidId(context: RouteContext): Promise<string | null> {
  const { id } = await context.params;
  return z.string().cuid().safeParse(id).success ? id : null;
}

export async function DELETE(request: Request, context: RouteContext) {
  const denied = await authorizeAdminMutation(request, "admin-contact-delete", 30);
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Inquiry storage is not configured." }, { status: 503 });
  }
  const id = await getValidId(context);
  if (!id) return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });

  try {
    const result = await prisma.contactMessage.deleteMany({ where: { id } });
    if (!result.count) return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Could not delete the stored website inquiry.", error);
    return NextResponse.json({ error: "Inquiry could not be deleted." }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const denied = await authorizeAdminMutation(request, "admin-contact-update");
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Inquiry storage is not configured." }, { status: 503 });
  }
  const id = await getValidId(context);
  if (!id) return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = inquiryUpdateSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid inquiry update." }, { status: 400 });
  }

  try {
    const result = await prisma.contactMessage.updateMany({ where: { id }, data: parsed.data });
    if (!result.count) return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Could not update the stored website inquiry.", error);
    return NextResponse.json({ error: "Inquiry could not be updated." }, { status: 500 });
  }
}
