import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { prisma } from "@/lib/prisma";
import { isRateLimited, requestAddress } from "@/lib/rate-limit";
import { sendInquiryNotification } from "@/lib/inquiry-notification";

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

  let stored = false;
  let storageError = "";
  if (process.env.DATABASE_URL) {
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
      stored = true;
    } catch (error: unknown) {
      console.error("Could not store the website inquiry.", error);
      storageError = "Inquiry database storage failed.";
    }
  }

  const notification = await sendInquiryNotification(parsed.data);
  if (notification.status === "failed") {
    console.error("Could not send the website inquiry notification.", notification.error);
  }

  const notified = notification.status === "sent";
  if (!stored && !notified) {
    const noIntegrationConfigured = !process.env.DATABASE_URL && notification.status === "skipped";
    return NextResponse.json(
      {
        error: noIntegrationConfigured
          ? "Inquiry storage and notifications are not configured."
          : "The inquiry could not be stored or notified.",
      },
      { status: noIntegrationConfigured ? 503 : 502 },
    );
  }

  const warning = [
    storageError,
    ...(notification.status === "failed" ? ["Owner email notification failed."] : []),
  ].filter(Boolean).join(" ");

  return NextResponse.json(
    { success: true, stored, notified, ...(warning ? { warning } : {}) },
    { status: warning ? 207 : 201 },
  );
}
