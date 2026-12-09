import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminProjects } from "@/lib/projects";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LogoutButton } from "@/components/admin/logout-button";
import { ProjectRowActions } from "@/components/admin/project-row-actions";
import { ContactInbox, type ContactInboxMessage } from "@/components/admin/contact-inbox";

export const metadata: Metadata = {
  title: "Project dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await requireAdmin();
  const projects = await getAdminProjects();
  const contactMessages = process.env.DATABASE_URL
    ? await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    })
    : [];
  const messagesCount = process.env.DATABASE_URL ? await prisma.contactMessage.count() : 0;
  const messages: ContactInboxMessage[] = contactMessages.map((message) => ({
    ...message,
    createdAt: message.createdAt.toISOString(),
  }));
  const publishedCount = projects.filter((project) => project.published).length;
  return (
    <section className="min-h-[75vh] bg-mist py-10 sm:py-14">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-emerald-800">OWNER DASHBOARD</p>
            <h1 className="display-heading mt-2 text-3xl font-semibold text-ink sm:text-4xl">Your projects</h1>
            <p className="mt-2 text-sm text-slate-500">Signed in as {session.login}. One place to keep every case study current.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/projects/new" className={buttonVariants({ size: "default" }) + " h-11 gap-2 rounded-full px-5"}><Plus size={16} /> New project</Link>
            <LogoutButton />
          </div>
        </div>
        {!process.env.DATABASE_URL && <div role="alert" className="mt-7 rounded-2xl border border-gold/50 bg-[#fff9eb] p-4 text-sm text-[#70521c]">Set <code>DATABASE_URL</code> and run the Prisma migration before adding or editing projects. Published sample case studies remain visible on the public site until the database is connected.</div>}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <StatCard label="Total projects" value={projects.length} icon={<Sparkles size={16} />} />
          <StatCard label="Published" value={publishedCount} />
          <StatCard label="Enquiries received" value={messagesCount} />
        </div>
        <Card className="mt-8 overflow-hidden rounded-2xl border-ink/8 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-ink/8 bg-white px-5 py-5 sm:px-7">
            <CardTitle className="display-heading text-lg font-semibold text-ink">Portfolio</CardTitle>
            <span className="text-xs text-slate-500">{projects.length} {projects.length === 1 ? "project" : "projects"}</span>
          </CardHeader>
          <CardContent className="p-0">
            {projects.length ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-mist/80 hover:bg-mist/80">
                      <TableHead className="min-w-[220px] pl-5">Project</TableHead>
                      <TableHead>Industry</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Featured</TableHead>
                      <TableHead className="pr-5 text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projects.map((project) => (
                      <TableRow key={project.id} className="bg-white">
                        <TableCell className="pl-5">
                          <span className="block max-w-[260px] truncate font-semibold text-ink">{project.title}</span>
                          {project.isSample && <span className="mt-1 inline-block text-[0.62rem] font-semibold uppercase tracking-wider text-[#936b20]">Editable sample</span>}
                        </TableCell>
                        <TableCell className="text-xs text-slate-600">{project.industry}</TableCell>
                        <TableCell><Badge variant={project.published ? "default" : "outline"} className={project.published ? "rounded-full bg-emerald/12 text-emerald-900 hover:bg-emerald/12" : "rounded-full"}>{project.published ? "Published" : "Draft"}</Badge></TableCell>
                        <TableCell className="whitespace-nowrap text-xs text-slate-500">{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(project.projectDate))}</TableCell>
                        <TableCell className="text-sm">{project.featured ? "Yes" : "—"}</TableCell>
                        <TableCell className="pr-4 text-right"><ProjectRowActions id={project.id} slug={project.slug} published={project.published} featured={project.featured} title={project.title} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="bg-white px-6 py-16 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#e6f5ee] text-emerald-800"><Sparkles size={20} /></div>
                <h2 className="display-heading mt-4 text-xl font-semibold text-ink">Your next case study starts here.</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">Add a project when the database is ready. Drafts are private until you choose to publish.</p>
                {process.env.DATABASE_URL && <Link href="/admin/projects/new" className={buttonVariants({ size: "default" }) + " mt-5 h-10 rounded-full px-5"}><Plus size={15} /> Create first project</Link>}
              </div>
            )}
          </CardContent>
        </Card>
        <ContactInbox messages={messages} />
      </div>
    </section>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon?: React.ReactNode }) {
  return (
    <Card className="rounded-2xl border-ink/8 shadow-sm">
      <CardContent className="flex items-center justify-between p-5">
        <div><p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-1 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-ink">{value}</p></div>
        {icon && <span className="grid size-9 place-items-center rounded-xl bg-[#e6f5ee] text-emerald-800">{icon}</span>}
      </CardContent>
    </Card>
  );
}
