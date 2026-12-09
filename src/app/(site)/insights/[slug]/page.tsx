import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/markdown-content";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedInsightBySlug } from "@/lib/insights";
import { site } from "@/lib/site";
import { WhatsAppButton } from "@/components/whatsapp-button";

type RouteParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedInsightBySlug(slug);
  if (!post) return pageMetadata({
    title: "Insight not found",
    description: "This insight is not available.",
    pathname: `/insights/${encodeURIComponent(slug)}`,
    noIndex: true,
  });
  return pageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    pathname: `/insights/${encodeURIComponent(post.slug)}`,
  });
}

export default async function InsightDetailPage({ params }: RouteParams) {
  const { slug } = await params;
  const post = await getPublishedInsightBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <header className="bg-mist py-10 sm:py-14">
        <div className="section-wrap max-w-4xl">
          <div className="dark-surface rounded-[2rem] p-7 sm:p-10">
            <Link href="/insights" className="inline-flex min-h-11 items-center gap-2 text-sm text-white/70 hover:text-white">
              <ArrowLeft size={15} /> All insights
            </Link>
            <p className="eyebrow mt-7 text-gold">INSIGHTS / {site.name.toUpperCase()}</p>
            <h1 className="display-heading mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">{post.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/70">{post.excerpt}</p>
            {post.publishedAt && (
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/70">
                <CalendarDays size={15} />
                <time dateTime={post.publishedAt.toISOString()}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(post.publishedAt)}</time>
              </p>
            )}
          </div>
        </div>
      </header>
      <section className="bg-ivory py-14 sm:py-20">
        <div className="section-wrap max-w-4xl">
          <MarkdownContent content={post.content} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm sm:p-10" />
          <div className="mt-12 flex flex-col gap-5 rounded-2xl bg-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="eyebrow text-emerald-800">HAVE A PROCESS IN MIND?</p>
              <p className="display-heading mt-2 text-xl font-semibold text-ink">Let’s make the next step practical.</p>
            </div>
            <WhatsAppButton appearance="pill" size="lg" className="shrink-0" />
          </div>
        </div>
      </section>
    </article>
  );
}
