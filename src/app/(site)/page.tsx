import type { Metadata } from "next";
import { HomeSections } from "@/components/sections/home";
import { getFeaturedProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedTestimonials } from "@/lib/testimonials";

export const metadata: Metadata = pageMetadata({
  title: "Practical AI & workflow automation",
  description: "Independent AI and workflow automation for growing businesses in India. Reduce repetitive work with systems built around your existing tools.",
  pathname: "/",
});

export default async function Home() {
  const [projects, testimonials] = await Promise.all([
    getFeaturedProjects(),
    getPublishedTestimonials(),
  ]);
  return <HomeSections projects={projects} testimonials={testimonials} />;
}
