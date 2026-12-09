import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { authorizeAdminMutation } from "@/lib/admin-api";
import { testimonialInputSchema } from "@/lib/admin-content-schemas";
import { prisma } from "@/lib/prisma";
import { readJsonBody } from "@/lib/request-security";

export async function POST(request: Request) {
  const denied = await authorizeAdminMutation(request, "admin-testimonials");
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Testimonials need a configured PostgreSQL database." }, { status: 503 });
  }
  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) return NextResponse.json({ error: body.error }, { status: body.status });
  const parsed = testimonialInputSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check testimonial details." }, { status: 400 });
  }
  try {
    const testimonial = await prisma.testimonial.create({ data: parsed.data });
    revalidatePath("/");
    return NextResponse.json({ success: true, id: testimonial.id }, { status: 201 });
  } catch (error: unknown) {
    console.error("Could not create testimonial.", error);
    return NextResponse.json({ error: "The testimonial could not be saved." }, { status: 500 });
  }
}
