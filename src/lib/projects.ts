import { sampleProjects, type ProjectRecord } from "@/lib/sample-projects";
import { prisma } from "@/lib/prisma";

function toRecord(project: {
  id: string;
  title: string;
  slug: string;
  industry: string;
  description: string;
  coverImage: string | null;
  problem: string;
  solution: string;
  resultHeadline: string;
  resultDetails: string;
  tools: string[];
  demoVideoUrl: string | null;
  screenshots: string[];
  featured: boolean;
  published: boolean;
  isSample: boolean;
  projectDate: Date;
}): ProjectRecord {
  return { ...project, projectDate: project.projectDate.toISOString() };
}

export async function getPublicProjects(): Promise<ProjectRecord[]> {
  if (!process.env.DATABASE_URL) return sampleProjects;
  const projects = await prisma.project.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { projectDate: "desc" }],
  });
  return projects.map(toRecord);
}

export async function getFeaturedProjects(): Promise<ProjectRecord[]> {
  if (!process.env.DATABASE_URL) return sampleProjects.filter((project) => project.featured);
  const projects = await prisma.project.findMany({
    where: { published: true, featured: true },
    orderBy: { projectDate: "desc" },
    take: 4,
  });
  return projects.map(toRecord);
}

export async function getProjectBySlug(slug: string): Promise<ProjectRecord | null> {
  if (!process.env.DATABASE_URL) {
    return sampleProjects.find((project) => project.slug === slug) ?? null;
  }
  const project = await prisma.project.findFirst({ where: { slug, published: true } });
  return project ? toRecord(project) : null;
}

export async function getAdminProjects(): Promise<ProjectRecord[]> {
  if (!process.env.DATABASE_URL) return [];
  const projects = await prisma.project.findMany({
    orderBy: [{ projectDate: "desc" }, { createdAt: "desc" }],
  });
  return projects.map(toRecord);
}

export async function getAdminProjectById(id: string): Promise<ProjectRecord | null> {
  if (!process.env.DATABASE_URL) return null;
  const project = await prisma.project.findUnique({ where: { id } });
  return project ? toRecord(project) : null;
}
