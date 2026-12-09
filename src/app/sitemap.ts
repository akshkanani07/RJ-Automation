import type { MetadataRoute } from "next";
import { getPublicProjects } from "@/lib/projects";
import { serviceList, site } from "@/lib/site";
import { getPublishedInsights } from "@/lib/insights";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["/", "/services", "/automation-roi", "/work", "/insights", "/about", "/contact", "/terms", "/privacy"];
  const staticEntries: MetadataRoute.Sitemap = paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/work" || path === "/services" ? 0.8 : 0.6,
  }));
  const serviceEntries: MetadataRoute.Sitemap = serviceList.map((service) => ({
    url: new URL(`/services/${encodeURIComponent(service.slug)}`, site.url).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const projects = await getPublicProjects();
  const insights = await getPublishedInsights();
  const projectEntries: MetadataRoute.Sitemap = projects
    .filter((project) => project.published && !project.isSample)
    .map((project) => ({
      url: new URL(`/work/${encodeURIComponent(project.slug)}`, site.url).toString(),
      lastModified: new Date(project.projectDate),
      changeFrequency: "monthly",
      priority: project.featured ? 0.7 : 0.5,
    }));
  const insightEntries: MetadataRoute.Sitemap = insights.map((post) => ({
    url: new URL(`/insights/${encodeURIComponent(post.slug)}`, site.url).toString(),
    lastModified: post.publishedAt ?? post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...projectEntries,
    ...insightEntries,
  ];
}
