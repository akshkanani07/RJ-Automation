import { NextResponse } from "next/server";
import { authorizeAdminRead } from "@/lib/admin-api";
import { buildInquiryWhere, parseInquiryFilters } from "@/lib/inquiry-search";
import { prisma } from "@/lib/prisma";

function csvCell(value: string | null): string {
  const normalized = value ?? "";
  const protectedValue = /^[\s]*[=+\-@]/.test(normalized) ? `'${normalized}` : normalized;
  return `"${protectedValue.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const denied = await authorizeAdminRead(request, "admin-inquiry-export", 10);
  if (denied) return denied;
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Inquiry storage is not configured." }, { status: 503 });
  }

  const filters = parseInquiryFilters(new URL(request.url).searchParams);
  try {
    const messages = await prisma.contactMessage.findMany({
      where: buildInquiryWhere(filters),
      orderBy: { createdAt: "desc" },
    });
    const headers = [
      "Received at", "Name", "Phone", "Email", "Company", "Service", "Budget",
      "Status", "Requirement", "Private notes",
    ];
    const rows = messages.map((message) => [
      message.createdAt.toISOString(),
      message.name,
      message.phone,
      message.email,
      message.company,
      message.service,
      message.budget,
      message.status,
      message.message,
      message.notes,
    ].map(csvCell).join(","));
    const csv = [headers.map((value) => csvCell(value)).join(","), ...rows].join("\r\n");
    return new NextResponse(`\uFEFF${csv}`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="rj-automation-inquiries.csv"',
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error: unknown) {
    console.error("Could not export website inquiries.", error);
    return NextResponse.json({ error: "The inquiries could not be exported." }, { status: 500 });
  }
}
