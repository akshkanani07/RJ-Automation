import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3, Wrench } from "lucide-react";
import { getProjectBySlug, getPublicProjects } from "@/lib/projects";
import type { ProjectRecord } from "@/lib/sample-projects";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/lib/site";
import { canOptimizeImage } from "@/lib/image-optimization";
import { pageMetadata } from "@/lib/page-metadata";
import { MarkdownContent } from "@/components/markdown-content";
import { GeneratedCover } from "@/components/generated-cover";
import { extractMarkdownHeadings } from "@/lib/markdown-headings";
import { parseLeadingResultMetric } from "@/lib/result-metric";
import {
  CaseStudyTableOfContents,
  DemoVideoEmbed,
  ReadingProgress,
  ScreenshotLightbox,
} from "@/components/case-study-interactions";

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

function getRelatedProjects(project: ProjectRecord, projects: ProjectRecord[]): ProjectRecord[] {
  return projects
    .filter((candidate) => candidate.slug !== project.slug)
    .map((candidate) => {
      const sharedTools = candidate.tools.filter((tool) => project.tools.includes(tool)).length;
      return {
        candidate,
        score: (candidate.industry === project.industry ? 100 : 0) + sharedTools,
      };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.candidate.title.localeCompare(b.candidate.title))
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}

function ProjectResult({ project }: { project: ProjectRecord }) {
  const parsed = parseLeadingResultMetric(project.resultHeadline);

  return (
    <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm">
      <p className="eyebrow text-emerald-800">{project.isSample ? "ILLUSTRATIVE OUTCOME" : "THE RESULT"}</p>
      {parsed ? (
        <div className="mt-4">
          <p className="display-heading text-4xl font-semibold leading-none tracking-tight text-ink sm:text-5xl">{parsed.metric}</p>
          {parsed.label && <p className="mt-3 text-base font-semibold leading-6 text-ink">{parsed.label}</p>}
        </div>
      ) : (
        <p className="display-heading mt-4 text-2xl font-semibold leading-snug text-ink">{project.resultHeadline}</p>
      )}
      <MarkdownContent content={project.resultDetails} className="mt-3 text-sm" />
      {project.isSample && <p className="mt-4 rounded-xl bg-[#fff9eb] p-3 text-xs leading-5 text-[#805b1c]">Sample case study: replace with a verified result and client-approved details before presenting it as client work.</p>}
    </div>
  );
}

function ProjectNavigation({
  previous,
  next,
}: {
  previous: ProjectRecord | undefined;
  next: ProjectRecord | undefined;
}) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="Project navigation" className="mt-12 grid gap-4 sm:grid-cols-2">
      {previous ? (
        <Link href={`/work/${encodeURIComponent(previous.slug)}`} className="group flex min-h-20 items-center gap-3 rounded-2xl border border-ink/8 bg-white p-5 transition-colors hover:border-emerald/30 hover:bg-mist">
          <ArrowLeft size={17} className="shrink-0 text-emerald-800" />
          <span className="min-w-0">
            <span className="eyebrow block text-slate-600">PREVIOUS PROJECT</span>
            <span className="mt-1 block truncate text-sm font-semibold text-ink group-hover:text-emerald-900">{previous.title}</span>
          </span>
        </Link>
      ) : <div aria-hidden="true" className="hidden sm:block" />}
      {next ? (
        <Link href={`/work/${encodeURIComponent(next.slug)}`} className="group flex min-h-20 items-center justify-end gap-3 rounded-2xl border border-ink/8 bg-white p-5 text-right transition-colors hover:border-emerald/30 hover:bg-mist">
          <span className="min-w-0">
            <span className="eyebrow block text-slate-600">NEXT PROJECT</span>
            <span className="mt-1 block truncate text-sm font-semibold text-ink group-hover:text-emerald-900">{next.title}</span>
          </span>
          <ArrowRight size={17} className="shrink-0 text-emerald-800" />
        </Link>
      ) : <div aria-hidden="true" className="hidden sm:block" />}
    </nav>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([
    getProjectBySlug(slug),
    getPublicProjects(),
  ]);
  if (!project) notFound();

  const date = new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "long" }).format(new Date(project.projectDate));
  const projectUrl = new URL(`/work/${encodeURIComponent(project.slug)}`, site.url).toString();
  const inquiry = {
    type: "project" as const,
    projectTitle: project.title,
    projectUrl,
    industry: project.industry,
  };
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const previous = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const next = projectIndex >= 0 ? projects[projectIndex + 1] : undefined;
  const related = getRelatedProjects(project, projects);
  const headings = [
    ...extractMarkdownHeadings(project.problem, "problem"),
    ...extractMarkdownHeadings(project.solution, "solution"),
  ];
  const breadcrumbs = [
    { name: "Home", item: new URL("/", site.url).toString() },
    { name: "Work", item: new URL("/work", site.url).toString() },
    { name: project.title, item: projectUrl },
  ];
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      item: breadcrumb.item,
    })),
  };

  return (
    <>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData).replace(/</g, "\\u003c") }} />
      <header className="dark-surface pb-14 pt-10 sm:pb-20 sm:pt-12">
        <div className="section-wrap">
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/70">
              <li><Link href="/" className="inline-flex min-h-11 items-center hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/work" className="inline-flex min-h-11 items-center hover:text-white">Work</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-[48vw] truncate text-white">{project.title}</li>
            </ol>
          </nav>
          <div className="mt-8 max-w-4xl">
            <p className="eyebrow text-gold">{project.industry}</p>
            <h1 className="display-heading mt-5 text-4xl font-semibold leading-[1.08] text-white sm:text-5xl md:text-6xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{project.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="inline-flex min-h-11 items-center gap-2"><Clock3 size={15} />{date}</span>
              {project.isSample && <Badge className="min-h-8 rounded-full border-gold/40 bg-gold/10 px-3 text-xs text-gold hover:bg-gold/10">Sample project</Badge>}
            </div>
          </div>
        </div>
      </header>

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

          <div className="mt-12 grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <article className="min-w-0 space-y-10">
              <section>
                <p className="eyebrow text-emerald-800">THE CHALLENGE</p>
                <h2 className="display-heading mt-3 text-2xl font-semibold text-ink">Problem</h2>
                <MarkdownContent content={project.problem} idPrefix="problem" className="mt-4 text-base" />
              </section>
              <section>
                <p className="eyebrow text-emerald-800">THE APPROACH</p>
                <h2 className="display-heading mt-3 text-2xl font-semibold text-ink">Solution</h2>
                <MarkdownContent content={project.solution} idPrefix="solution" className="mt-4 text-base" />
              </section>
              {project.screenshots.length > 0 && (
                <section>
                  <p className="eyebrow text-emerald-800">A CLOSER LOOK</p>
                  <ScreenshotLightbox screenshots={project.screenshots} projectTitle={project.title} />
                </section>
              )}
              {project.demoVideoUrl && (
                <section>
                  <p className="eyebrow text-emerald-800">DEMO VIDEO</p>
                  <DemoVideoEmbed videoUrl={project.demoVideoUrl} projectTitle={project.title} />
                </section>
              )}
            </article>

            <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start">
              <ProjectResult project={project} />
              <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm">
                <p className="eyebrow text-violet">TOOLS USED</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => <span key={tool} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-slate-700"><Wrench size={13} />{tool}</span>)}
                </div>
              </div>
              {headings.length >= 3 && <CaseStudyTableOfContents headings={headings} />}
            </aside>
          </div>

          <div className="mt-16 rounded-[1.75rem] bg-mist p-7 sm:p-10">
            <p className="eyebrow text-emerald-800">HAVE A SIMILAR CHALLENGE?</p>
            <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <h2 className="display-heading max-w-2xl text-3xl font-semibold text-ink">Let’s make your version work for your team.</h2>
              <WhatsAppButton appearance="pill" size="lg" message={inquiry} />
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-16" aria-labelledby="related-projects-title">
              <p className="eyebrow text-violet">RELATED WORK</p>
              <h2 id="related-projects-title" className="display-heading mt-3 text-2xl font-semibold text-ink">Related projects</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link key={item.id} href={`/work/${encodeURIComponent(item.slug)}`} className="group rounded-2xl border border-ink/8 bg-white p-5 transition-colors hover:border-emerald/30 hover:bg-mist">
                    <p className="eyebrow text-emerald-800">{item.industry}</p>
                    <h3 className="display-heading mt-3 text-lg font-semibold text-ink group-hover:text-emerald-900">{item.title}</h3>
                    {item.isSample && <span className="mt-4 inline-flex rounded-full border border-gold/50 bg-[#fff9eb] px-3 py-1.5 text-xs font-semibold text-[#805b1c]">Sample</span>}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <ProjectNavigation previous={previous} next={next} />
        </div>
      </section>
    </>
  );
}
