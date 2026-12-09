import type { Metadata } from "next";
import { TestimonialManager, type AdminTestimonial } from "@/components/admin/testimonial-manager";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Testimonials",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  await requireAdmin();
  let testimonials: AdminTestimonial[] = [];
  let loadError = false;
  if (process.env.DATABASE_URL) {
    try {
      const records = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });
      testimonials = records.map((record) => ({ ...record, createdAt: record.createdAt.toISOString() }));
    } catch (error: unknown) {
      console.error("Could not load testimonials for the admin workspace.", error);
      loadError = true;
    }
  }
  return (
    <section className="min-h-[75vh] bg-mist px-4 py-8 sm:px-7 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-emerald-800">OWNER WORKSPACE</p>
        <h1 className="display-heading mt-3 text-3xl font-semibold text-ink">Testimonials</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Client feedback appears on the public home page only after you confirm approval and publish it. No sample testimonials are included.</p>
        {!process.env.DATABASE_URL && <p role="alert" className="mt-6 rounded-xl border border-gold/50 bg-[#fff9eb] p-4 text-sm text-[#70521c]">Configure PostgreSQL and apply migrations to manage testimonials.</p>}
        {loadError && <p role="alert" className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">Testimonials could not be loaded. Existing data has not been changed.</p>}
        {process.env.DATABASE_URL && <div className="mt-8"><TestimonialManager testimonials={testimonials} /></div>}
      </div>
    </section>
  );
}
