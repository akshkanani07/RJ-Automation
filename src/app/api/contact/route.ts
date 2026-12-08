import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { prisma } from "@/lib/prisma";
import { isRateLimited, requestAddress } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const address = requestAddress(request);
  if (isRateLimited(`contact:${address}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many messages in a short time. Please try again in a few minutes." }, { status: 429 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid contact form." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ success: true, stored: false }, { status: 201 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Inquiry storage is not configured." }, { status: 503 });
  }

  await prisma.contactMessage.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email || null,
      phone: parsed.data.phone || null,
      company: parsed.data.company || null,
      service: parsed.data.service,
      budget: parsed.data.budget || null,
      message: parsed.data.message,
    },
  });

  return NextResponse.json({ success: true, stored: true }, { status: 201 });
}
