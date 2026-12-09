import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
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
      <section className="bg-mist pb-12 pt-16 sm:pb-16 sm:pt-20">
        <div className="section-wrap">
          <SectionHeading headingLevel="h1" eyebrow="OUR WORK / EXAMPLE PROJECTS" title="Examples of the problems I solve." description="Explore illustrative projects that show the operational problems, thoughtful integrations, and small internal tools I work on. These are samples, not client results." />
          <WorkFilters projects={projects} />
        </div>
      </section>
    </>
  );
}
