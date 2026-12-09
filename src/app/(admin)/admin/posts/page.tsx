import type { Metadata } from "next";
import { PostManager, type AdminPost } from "@/components/admin/post-manager";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Insights",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  await requireAdmin();
  let posts: AdminPost[] = [];
  let loadError = false;
  if (process.env.DATABASE_URL) {
    try {
      const records = await prisma.insightPost.findMany({ orderBy: [{ updatedAt: "desc" }] });
      posts = records.map((post) => ({
        ...post,
        publishedAt: post.publishedAt?.toISOString() ?? null,
        createdAt: post.createdAt.toISOString(),
        updatedAt: post.updatedAt.toISOString(),
      }));
    } catch (error: unknown) {
      console.error("Could not load insights for the admin workspace.", error);
      loadError = true;
    }
  }
  return (
    <section className="min-h-[75vh] bg-mist px-4 py-8 sm:px-7 sm:py-12">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-emerald-800">OWNER WORKSPACE</p>
        <h1 className="display-heading mt-3 text-3xl font-semibold text-ink">Insights</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Write Markdown articles and choose when they go public. Only published articles appear at <code>/insights</code> and in the sitemap.</p>
        {!process.env.DATABASE_URL && <p role="alert" className="mt-6 rounded-xl border border-gold/50 bg-[#fff9eb] p-4 text-sm text-[#70521c]">Configure PostgreSQL and apply migrations to manage articles.</p>}
        {loadError && <p role="alert" className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">Articles could not be loaded. Existing content has not been changed.</p>}
        {process.env.DATABASE_URL && <div className="mt-8"><PostManager posts={posts} /></div>}
      </div>
    </section>
  );
}
