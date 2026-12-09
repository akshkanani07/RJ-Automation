import type { Metadata } from "next";
import Link from "next/link";
import { Download, Search } from "lucide-react";
import { ContactInbox, type ContactInboxMessage } from "@/components/admin/contact-inbox";
import { buttonVariants } from "@/components/ui/button";
import { requireAdmin } from "@/lib/auth";
import { buildInquiryWhere, inquiryFilterQuery, parseInquiryFilters } from "@/lib/inquiry-search";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Website inquiries",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string; status?: string }>;

export default async function AdminInquiriesPage({ searchParams }: { searchParams: SearchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const rawFilters = new URLSearchParams();
  if (params.q) rawFilters.set("q", params.q);
  if (params.status) rawFilters.set("status", params.status);
  const filters = parseInquiryFilters(rawFilters);
  const where = buildInquiryWhere(filters);

  let messages: ContactInboxMessage[] = [];
  let total = 0;
  let loadError = false;
  if (process.env.DATABASE_URL) {
    try {
      const [rows, count] = await Promise.all([
        prisma.contactMessage.findMany({
          where,
          orderBy: { createdAt: "desc" },
          take: 500,
        }),
        prisma.contactMessage.count({ where }),
      ]);
      messages = rows.map((row) => ({ ...row, createdAt: row.createdAt.toISOString() }));
      total = count;
    } catch (error: unknown) {
      console.error("Could not load website inquiries.", error);
      loadError = true;
    }
  }

  const filterQuery = inquiryFilterQuery(filters);
  const exportHref = `/api/admin/contact-messages/export${filterQuery ? `?${filterQuery}` : ""}`;

  return (
    <section className="min-h-[75vh] bg-mist px-4 py-8 sm:px-7 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-emerald-800">OWNER WORKSPACE</p>
            <h1 className="display-heading mt-3 text-3xl font-semibold text-ink">Website inquiries</h1>
            <p className="mt-2 text-sm text-slate-600">Track follow-ups and keep private notes on each conversation.</p>
          </div>
          <Link href={exportHref} className={buttonVariants({ variant: "outline" }) + " h-11 gap-2 rounded-full px-5"}>
            <Download size={16} /> Export CSV
          </Link>
        </div>

        <form method="get" className="mt-7 grid gap-3 rounded-2xl border border-ink/8 bg-white p-4 shadow-sm sm:grid-cols-[1fr_180px_auto]">
          <label className="relative">
            <span className="sr-only">Search inquiries</span>
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              name="q"
              maxLength={100}
              defaultValue={filters.query}
              placeholder="Search name, company, phone, message…"
              className="h-11 w-full rounded-lg border border-ink/15 bg-white pl-10 pr-3 text-sm text-ink placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            />
          </label>
          <label>
            <span className="sr-only">Filter by status</span>
            <select
              name="status"
              defaultValue={filters.status ?? ""}
              className="h-11 w-full rounded-lg border border-ink/15 bg-white px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            >
              <option value="">All statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="CLOSED">Closed</option>
            </select>
          </label>
          <button type="submit" className={buttonVariants({ size: "default" }) + " h-11 gap-2 rounded-full px-5"}>
            <Search size={15} /> Search
          </button>
        </form>

        {!process.env.DATABASE_URL && (
          <p role="alert" className="mt-6 rounded-xl border border-gold/50 bg-[#fff9eb] p-4 text-sm text-[#70521c]">
            Set <code>DATABASE_URL</code> and apply the Prisma migrations to manage stored inquiries.
          </p>
        )}
        {loadError && (
          <p role="alert" className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            The database could not be reached. Existing inquiries have not been changed; try again when the database is available.
          </p>
        )}
        {process.env.DATABASE_URL && !loadError && (
          <div className="mt-8">
            <ContactInbox messages={messages} total={total} />
            {total > messages.length && (
              <p className="mt-4 text-center text-xs text-slate-500">Showing the latest {messages.length} matching records. CSV export includes all matches.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
