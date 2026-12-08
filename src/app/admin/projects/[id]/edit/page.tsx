import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getAdminProjects } from "@/lib/projects";
import { ProjectEditor } from "@/components/admin/project-editor";

export const metadata: Metadata = { title: "Edit project", robots: { index: false, follow: false } };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const projects = await getAdminProjects();
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return <section className="min-h-[75vh] bg-mist py-8 sm:py-12"><div className="section-wrap"><ProjectEditor project={project} /></div></section>;
}
