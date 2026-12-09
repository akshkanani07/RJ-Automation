import { NextResponse } from "next/server";
import { after } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { prisma } from "@/lib/prisma";
import { isRateLimited, RateLimitUnavailableError, requestAddress } from "@/lib/rate-limit";
import { sendInquiryNotification } from "@/lib/inquiry-notification";
import { isSameOriginRequest, readJsonBody } from "@/lib/request-security";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "This inquiry request could not be verified." }, { status: 403 });
  }
  const address = requestAddress(request);
  try {
    if (await isRateLimited(`contact:${address}`, 5, 10 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many messages in a short time. Please try again in a few minutes." }, { status: 429 });
    }
  } catch (error: unknown) {
    if (!(error instanceof RateLimitUnavailableError)) throw error;
    console.error("Could not check the contact form rate limit.", error);
    return NextResponse.json({ error: "The contact form is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }

  const body = await readJsonBody(request, 16 * 1024);
  if (!body.ok) {
    return NextResponse.json({ error: body.error }, { status: body.status });
  }
  const parsed = contactSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ success: true, stored: false }, { status: 201 });
  }

  after(async () => {
    const notification = await sendInquiryNotification(parsed.data);
    if (notification.status === "failed") {
      console.error("Could not send the website inquiry notification.", notification.error);
    }
  });

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Inquiry storage is not configured." },
      { status: 503 },
    );
  }

  try {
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
  } catch (error: unknown) {
    console.error("Could not store the website inquiry.", error);
    return NextResponse.json(
      { error: "The inquiry could not be stored. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true, stored: true }, { status: 201 });
}
