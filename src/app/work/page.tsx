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
          <SectionHeading headingLevel="h1" eyebrow="OUR WORK / RECENT BUILDS" title="Real builds, real businesses." description="Explore the operational problems, thoughtful integrations, and small internal tools I work on. Starter examples are clearly marked until replaced with approved client stories." />
          <WorkFilters projects={projects} />
        </div>
      </section>
    </>
  );
}
