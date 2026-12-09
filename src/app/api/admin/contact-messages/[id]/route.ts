import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isRateLimited, requestAddress } from "@/lib/rate-limit";
import { isSameOriginRequest } from "@/lib/request-security";
import { z } from "zod";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  if (!isSameOriginRequest(_request)) {
    return NextResponse.json({ error: "This delete request could not be verified." }, { status: 403 });
  }
  if (!await getAdminSession()) {
    return NextResponse.json({ error: "Owner authentication is required." }, { status: 401 });
  }
  if (isRateLimited(`admin-contact-delete:${requestAddress(_request)}`, 30, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many delete requests. Try again later." }, { status: 429 });
  }
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Inquiry storage is not configured." }, { status: 503 });
  }

  const { id } = await context.params;
  if (!z.string().cuid().safeParse(id).success) {
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  try {
    const result = await prisma.contactMessage.deleteMany({ where: { id } });
    if (result.count === 0) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Could not delete the stored website inquiry.", error);
    return NextResponse.json({ error: "Inquiry could not be deleted." }, { status: 500 });
  }
}
