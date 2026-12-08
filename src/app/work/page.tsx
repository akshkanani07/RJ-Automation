import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { WorkFilters } from "@/components/work-filters";
import { getPublicProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore practical AI and workflow automation case studies from RJ Automation.",
};

export default async function WorkPage() {
  const projects = await getPublicProjects();
  return (
    <>
      <section className="bg-mist pb-12 pt-16 sm:pb-16 sm:pt-20">
        <div className="section-wrap">
          <SectionHeading eyebrow="OUR WORK / RECENT BUILDS" title="Real builds, real businesses." description="Explore the operational problems, thoughtful integrations, and small internal tools I work on. Starter examples are clearly marked until replaced with approved client stories." />
          <WorkFilters projects={projects} />
        </div>
      </section>
    </>
  );
}
