import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock3, Wrench } from "lucide-react";
import { getProjectBySlug } from "@/lib/projects";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/lib/site";
import { canOptimizeImage } from "@/lib/image-optimization";
import { pageMetadata } from "@/lib/page-metadata";
import { MarkdownContent } from "@/components/markdown-content";
import { GeneratedCover } from "@/components/generated-cover";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Case study not found" };
  return pageMetadata({
    title: project.title,
    description: project.description,
    pathname: `/work/${encodeURIComponent(project.slug)}`,
    image: project.coverImage ?? undefined,
    noIndex: project.isSample,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const date = new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "long" }).format(new Date(project.projectDate));
  const projectUrl = new URL(`/work/${encodeURIComponent(project.slug)}`, site.url).toString();
  const inquiry = {
    type: "project" as const,
    projectTitle: project.title,
    projectUrl,
    industry: project.industry,
  };

  return (
    <>
      <section className="dark-surface pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="section-wrap">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"><ArrowLeft size={15} /> All work</Link>
          <div className="mt-12 max-w-4xl">
            <p className="eyebrow text-gold">{project.industry}</p>
            <h1 className="display-heading mt-5 text-4xl font-semibold leading-[1.08] text-white sm:text-5xl md:text-6xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">{project.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-white/55">
              <span className="inline-flex items-center gap-2"><Clock3 size={14} /> {date}</span>
              {project.isSample && <Badge className="min-h-7 rounded-full border-gold/40 bg-gold/10 px-3 text-xs text-gold hover:bg-gold/10">Sample</Badge>}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory pb-20">
        <div className="section-wrap">
          <div className="-mt-2 overflow-hidden rounded-[1.75rem] border border-white/60 bg-mist shadow-[0_25px_70px_rgba(11,16,32,0.12)]">
            {project.coverImage ? (
              <div className="relative aspect-[16/8] min-h-[260px] w-full">
                <Image src={project.coverImage} alt={project.title} fill sizes="100vw" className="object-cover" unoptimized={!canOptimizeImage(project.coverImage)} preload />
              </div>
            ) : (
              <div className="relative aspect-[16/8] min-h-[260px] w-full">
                <GeneratedCover slug={project.slug} isSample={project.isSample} className="absolute inset-0" />
              </div>
            )}
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
            <article className="space-y-10">
              <section>
                <p className="eyebrow text-emerald-800">THE CHALLENGE</p>
                <h2 className="display-heading mt-3 text-2xl font-semibold text-ink">Problem</h2>
                <MarkdownContent content={project.problem} className="mt-4 text-base" />
              </section>
              <section>
                <p className="eyebrow text-emerald-800">THE APPROACH</p>
                <h2 className="display-heading mt-3 text-2xl font-semibold text-ink">Solution</h2>
                <MarkdownContent content={project.solution} className="mt-4 text-base" />
              </section>
              {project.screenshots.length > 0 && (
                <section>
                  <p className="eyebrow text-emerald-800">A CLOSER LOOK</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {project.screenshots.map((screenshot, index) => (
                      <div key={`${screenshot}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink/8 bg-white">
                        <Image src={screenshot} alt={`${project.title} screenshot ${index + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" unoptimized={!canOptimizeImage(screenshot)} />
                      </div>
                    ))}
                  </div>
                </section>
              )}
              {project.demoVideoUrl && (
                <a href={project.demoVideoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 underline underline-offset-4">Watch the demo <ArrowUpRight size={15} /></a>
              )}
            </article>
            <aside className="space-y-5">
              <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm">
                <p className="eyebrow text-emerald-800">{project.isSample ? "ILLUSTRATIVE OUTCOME" : "THE RESULT"}</p>
                <p className="display-heading mt-4 text-2xl font-semibold leading-snug text-ink">{project.resultHeadline}</p>
                <MarkdownContent content={project.resultDetails} className="mt-3 text-sm" />
                {project.isSample && <p className="mt-4 rounded-xl bg-[#fff9eb] p-3 text-xs leading-5 text-[#805b1c]">Sample case study: replace with a verified result and client-approved details.</p>}
              </div>
              <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm">
                <p className="eyebrow text-violet">TOOLS USED</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => <span key={tool} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-slate-600"><Wrench size={12} />{tool}</span>)}
                </div>
              </div>
            </aside>
          </div>
          <div className="mt-16 rounded-[1.75rem] bg-mist p-7 sm:p-10">
            <p className="eyebrow text-emerald-800">HAVE A SIMILAR CHALLENGE?</p>
            <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2 className="display-heading max-w-2xl text-3xl font-semibold text-ink">Let’s make your version work for your team.</h2>
              <WhatsAppButton appearance="pill" size="lg" message={inquiry} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
