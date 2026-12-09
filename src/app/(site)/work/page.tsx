import type { Metadata } from "next";
import { WorkFilters } from "@/components/work-filters";
import { getPublicProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Explore practical AI and workflow automation case studies and clearly marked illustrative examples from RJ Automation.",
  pathname: "/work",
});

export default async function WorkPage() {
  const projects = await getPublicProjects();
  return (
    <>
      <header className="bg-mist py-10 sm:py-14">
        <div className="section-wrap">
          <div className="dark-surface rounded-[2rem] p-7 sm:p-10 lg:p-12">
            <p className="eyebrow text-gold">OUR WORK / EXAMPLE PROJECTS</p>
            <h1 className="display-heading mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">Examples of the problems I solve.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Explore illustrative projects that show the operational problems, thoughtful integrations, and small internal tools I work on. These are samples, not client results.</p>
          </div>
        </div>
      </header>
      <section className="bg-ivory pb-16 pt-6 sm:pb-20">
        <div className="section-wrap">
          <WorkFilters projects={projects} />
        </div>
      </section>
    </>
  );
}
