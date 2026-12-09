import type { MetadataRoute } from "next";
import { getPublicProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["/", "/services", "/work", "/about", "/contact", "/terms", "/privacy"];
  const staticEntries: MetadataRoute.Sitemap = paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/work" || path === "/services" ? 0.8 : 0.6,
  }));
  const projects = await getPublicProjects();
  const projectEntries: MetadataRoute.Sitemap = projects
    .filter((project) => project.published && !project.isSample)
    .map((project) => ({
      url: new URL(`/work/${encodeURIComponent(project.slug)}`, site.url).toString(),
      lastModified: new Date(project.projectDate),
      changeFrequency: "monthly",
      priority: project.featured ? 0.7 : 0.5,
    }));

  return [
    ...staticEntries,
    ...projectEntries,
  ];
}
