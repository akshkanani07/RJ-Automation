import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { ProjectEditor } from "@/components/admin/project-editor";

export const metadata: Metadata = { title: "New project", robots: { index: false, follow: false } };

export default async function NewProjectPage() {
  await requireAdmin();
  return <section className="min-h-[75vh] bg-mist py-8 sm:py-12"><div className="section-wrap"><ProjectEditor /></div></section>;
}
