import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedInsights } from "@/lib/insights";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description: "Practical notes on AI, workflow automation, and building reliable systems for growing businesses.",
  pathname: "/insights",
});

export default async function InsightsPage() {
  const posts = await getPublishedInsights();
  return (
    <>
      <section className="dark-surface py-20 sm:py-24">
        <div className="section-wrap">
          <p className="eyebrow text-gold">INSIGHTS / PRACTICAL NOTES</p>
          <h1 className="display-heading mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">Useful thinking for work that runs better.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">Field notes on thoughtful automation, applied AI, and the details that make connected systems dependable.</p>
        </div>
      </section>
      <section className="bg-ivory py-16 sm:py-20">
        <div className="section-wrap">
          {posts.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {posts.map((post) => (
                <article key={post.id} className="surface-card flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays size={14} />
                    <time dateTime={post.publishedAt?.toISOString()}>{post.publishedAt ? new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(post.publishedAt) : ""}</time>
                  </div>
                  <h2 className="display-heading mt-5 text-2xl font-semibold text-ink">{post.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{post.excerpt}</p>
                  <Link href={`/insights/${encodeURIComponent(post.slug)}`} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-ink">
                    Read insight <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-ink/15 bg-white px-6 py-14 text-center">
              <h2 className="display-heading text-2xl font-semibold text-ink">Thoughtful notes are on the way.</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">New articles will appear here after they are reviewed and published by RJ Automation.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
