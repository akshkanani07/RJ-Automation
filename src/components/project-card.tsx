import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRecord } from "@/lib/sample-projects";
import { site } from "@/lib/site";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { canOptimizeImage } from "@/lib/image-optimization";
import { GeneratedCover } from "@/components/generated-cover";

export function ProjectCard({ project }: { project: ProjectRecord }) {
  const projectUrl = new URL(`/work/${encodeURIComponent(project.slug)}`, site.url).toString();

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden">
      <Link href={`/work/${project.slug}`} className="relative block aspect-[1.55/1] overflow-hidden bg-[linear-gradient(135deg,#e7f6ef,#eef0ff_55%,#fff5df)]" aria-label={`Read case study: ${project.title}, ${project.industry}`}>
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={`${project.title} cover`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            unoptimized={!canOptimizeImage(project.coverImage)}
          />
        ) : (
          <GeneratedCover slug={project.slug} isSample={project.isSample} className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]" />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
          {project.industry}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {project.isSample && <div><Badge variant="outline" className="min-h-7 rounded-full border-gold/60 bg-[#fff9eb] px-3 text-xs text-[#805b1c]">Sample</Badge></div>}
        <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold leading-snug tracking-[-0.03em] text-ink sm:text-xl">
          <Link href={`/work/${project.slug}`} className="transition-colors hover:text-emerald-800">{project.title}</Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{project.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <Link href={`/work/${project.slug}`} className="eyebrow inline-flex min-h-11 items-center gap-2 text-xs text-ink transition-colors hover:text-emerald-800">
            Read the case study <ArrowUpRight size={14} />
          </Link>
          <WhatsAppButton
            size="sm"
            message={{
              type: "project",
              projectTitle: project.title,
              projectUrl,
              industry: project.industry,
            }}
          />
        </div>
      </div>
    </article>
  );
}
