import type { InquiryStatus, Prisma } from "@prisma/client";
import { inquiryStatusSchema } from "@/lib/admin-content-schemas";

export type InquiryFilters = {
  query: string;
  status: InquiryStatus | null;
};

export function parseInquiryFilters(searchParams: URLSearchParams): InquiryFilters {
  const rawStatus = searchParams.get("status");
  const parsedStatus = inquiryStatusSchema.safeParse(rawStatus);
  return {
    query: (searchParams.get("q") ?? "").trim().slice(0, 100),
    status: parsedStatus.success ? parsedStatus.data : null,
  };
}

export function buildInquiryWhere(filters: InquiryFilters): Prisma.ContactMessageWhereInput {
  const where: Prisma.ContactMessageWhereInput = {};
  if (filters.status) where.status = filters.status;
  if (filters.query) {
    where.OR = [
      { name: { contains: filters.query, mode: "insensitive" } },
      { email: { contains: filters.query, mode: "insensitive" } },
      { phone: { contains: filters.query, mode: "insensitive" } },
      { company: { contains: filters.query, mode: "insensitive" } },
      { service: { contains: filters.query, mode: "insensitive" } },
      { message: { contains: filters.query, mode: "insensitive" } },
      { notes: { contains: filters.query, mode: "insensitive" } },
    ];
  }
  return where;
}

export function inquiryFilterQuery(filters: InquiryFilters): string {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.status) params.set("status", filters.status);
  return params.toString();
}
