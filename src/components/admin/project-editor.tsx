"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ImagePlus, LoaderCircle, Save, X } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { projectInputSchema, type ProjectInput } from "@/lib/project-validation";
import type { ProjectRecord } from "@/lib/sample-projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MarkdownContent } from "@/components/markdown-content";

const knownTools = ["n8n", "Make", "Zapier", "OpenAI", "Google Sheets", "WhatsApp API", "Shopify", "Next.js", "PostgreSQL", "Prisma", "HubSpot", "Zoho", "Gmail", "Custom APIs"];
const inputClass = "h-11 rounded-xl border-ink/10 bg-white text-sm";

type Draft = Omit<ProjectInput, "id"> & { id?: string };

function createDraft(project?: ProjectRecord): Draft {
  return {
    id: project?.id,
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    industry: project?.industry ?? "",
    description: project?.description ?? "",
    coverImage: project?.coverImage ?? "",
    problem: project?.problem ?? "",
    solution: project?.solution ?? "",
    resultHeadline: project?.resultHeadline ?? "",
    resultDetails: project?.resultDetails ?? "",
    tools: project?.tools ?? [],
    demoVideoUrl: project?.demoVideoUrl ?? "",
    screenshots: project?.screenshots ?? [],
    featured: project?.featured ?? false,
    isSample: project?.isSample ?? false,
    status: project?.published ? "published" : "draft",
    projectDate: project?.projectDate.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
  };
}

function toSlug(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function MarkdownField({ label, value, onChange, hint }: { label: string; value: string; onChange: (value: string) => void; hint: string }) {
  const inputId = `project-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block text-sm font-semibold text-ink">{label}</label>
      <Tabs defaultValue="write">
        <TabsList className="h-12 rounded-lg bg-mist p-1">
          <TabsTrigger value="write" className="min-h-11 rounded-md px-3 text-xs">Write</TabsTrigger>
          <TabsTrigger value="preview" className="min-h-11 rounded-md px-3 text-xs">Preview</TabsTrigger>
        </TabsList>
        <TabsContent value="write" className="mt-2">
          <Textarea id={inputId} rows={7} value={value} onChange={(event) => onChange(event.target.value)} placeholder={hint} className="min-h-40 resize-y rounded-xl border-ink/10 bg-white text-sm leading-6" />
          <p className="mt-1 text-xs text-slate-600">Markdown headings and simple bullet lists are supported.</p>
        </TabsContent>
        <TabsContent value="preview" className="mt-2">
          <div className="min-h-40 rounded-xl border border-ink/8 bg-white p-4">
            {value.trim() ? <MarkdownContent content={value} /> : <p className="text-sm text-slate-500">Nothing to preview yet.</p>}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export function ProjectEditor({ project }: { project?: ProjectRecord }) {
  const router = useRouter();
  const [values, setValues] = useState<Draft>(() => createDraft(project));
  const [slugEdited, setSlugEdited] = useState(Boolean(project));
  const [otherTool, setOtherTool] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function updateText(key: "problem" | "solution" | "resultDetails", value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function toggleTool(tool: string) {
    setValues((current) => ({
      ...current,
      tools: current.tools.includes(tool) ? current.tools.filter((item) => item !== tool) : [...current.tools, tool],
    }));
  }

  async function uploadImage(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = await response.json() as { url?: string; error?: string };
      if (!response.ok || !result.url) throw new Error(result.error || "Upload failed.");
      update("coverImage", result.url);
      toast.success("Cover image uploaded.");
    } catch (cause) {
      toast.error("Image upload failed", { description: cause instanceof Error ? cause.message : "Try another image." });
    } finally {
      setUploading(false);
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const parsed = projectInputSchema.safeParse(values);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Check project fields and try again.";
      setError(message);
      toast.error("Project needs a few changes", { description: message });
      setBusy(false);
      return;
    }
    try {
      const response = await fetch("/api/admin/projects", {
        method: project ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Project could not be saved.");
      toast.success(project ? "Project updated." : "Project created.");
      router.push("/admin");
      router.refresh();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Project could not be saved.";
      setError(message);
      toast.error("Could not save project", { description: message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-ink"><ArrowLeft size={15} /> All projects</Link>
          <h1 className="display-heading mt-3 text-3xl font-semibold text-ink">{project ? "Edit project" : "New project"}</h1>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" className="h-11 rounded-full px-5" onClick={() => router.push("/admin")}>Cancel</Button>
          <Button type="submit" disabled={busy || uploading} className="h-11 rounded-full px-5">
            {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
            {busy ? "Saving…" : "Save project"}
          </Button>
        </div>
      </div>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p>}

      <div className="grid gap-8 xl:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="display-heading text-xl font-semibold text-ink">Project basics</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField label="Project title">
                <Input required minLength={3} maxLength={140} className={inputClass} value={values.title} onChange={(event) => {
                  const title = event.target.value;
                  setValues((current) => ({ ...current, title, ...(slugEdited ? {} : { slug: toSlug(title) }) }));
                }} />
              </FormField>
              <FormField label="URL slug">
                <Input required className={inputClass} value={values.slug} onChange={(event) => { setSlugEdited(true); update("slug", toSlug(event.target.value)); }} />
              </FormField>
              <FormField label="Industry label">
                <Input required className={inputClass} placeholder="E-COMMERCE · JEWELLERY" value={values.industry} onChange={(event) => update("industry", event.target.value)} />
              </FormField>
              <FormField label="Project date">
                <Input required type="date" className={inputClass} value={values.projectDate} onChange={(event) => update("projectDate", event.target.value)} />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label="Short description">
                  <Textarea required minLength={20} maxLength={260} rows={3} className="rounded-xl border-ink/10 bg-white text-sm" value={values.description} onChange={(event) => update("description", event.target.value)} />
                </FormField>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="display-heading text-xl font-semibold text-ink">The case study</h2>
            <div className="mt-6 space-y-6">
              <MarkdownField label="Problem" value={values.problem} onChange={(value) => updateText("problem", value)} hint="What was frustrating or unreliable before?" />
              <MarkdownField label="Solution" value={values.solution} onChange={(value) => updateText("solution", value)} hint="What did you build, and where does a person stay in control?" />
              <FormField label="Result headline metric">
                <Input required className={inputClass} placeholder="A clearer order-to-production handoff" value={values.resultHeadline} onChange={(event) => update("resultHeadline", event.target.value)} />
              </FormField>
              <MarkdownField label="Result details" value={values.resultDetails} onChange={(value) => updateText("resultDetails", value)} hint="Use only verified, client-approved outcomes. Explain how the result was measured." />
            </div>
          </section>

          <section className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="display-heading text-xl font-semibold text-ink">Tools and media</h2>
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-sm font-semibold text-ink">Tools used</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {knownTools.map((tool) => (
                    <label key={tool} className="flex cursor-pointer items-center gap-2 rounded-xl border border-ink/8 px-3 py-2.5 text-sm text-slate-600 hover:bg-mist">
                      <input type="checkbox" checked={values.tools.includes(tool)} onChange={() => toggleTool(tool)} className="size-4 accent-emerald-700" />
                      {tool}
                    </label>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <Input value={otherTool} onChange={(event) => setOtherTool(event.target.value)} placeholder="Add another tool" className={inputClass} />
                  <Button type="button" variant="outline" className="h-11 rounded-xl px-4" onClick={() => { const tool = otherTool.trim(); if (tool && !values.tools.includes(tool)) toggleTool(tool); setOtherTool(""); }}>Add</Button>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Cover image URL">
                  <Input className={inputClass} placeholder="https://… or /uploads/…" value={values.coverImage} onChange={(event) => update("coverImage", event.target.value)} />
                </FormField>
                <FormField label="Upload cover image" hint="JPEG, PNG, WebP, or GIF · max 5 MB · development only">
                  <label className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-ink/15 bg-ivory px-3 text-sm font-medium text-slate-600 hover:border-emerald/50">
                    {uploading ? <LoaderCircle size={15} className="animate-spin" /> : <ImagePlus size={15} />}
                    {uploading ? "Uploading…" : "Choose image"}
                    <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" disabled={uploading} onChange={(event) => { void uploadImage(event.target.files?.[0]); event.currentTarget.value = ""; }} />
                  </label>
                </FormField>
                <FormField label="Demo video URL" hint="Use a public HTTPS link, such as YouTube or Loom.">
                  <Input type="url" className={inputClass} placeholder="https://…" value={values.demoVideoUrl} onChange={(event) => update("demoVideoUrl", event.target.value)} />
                </FormField>
                <FormField label="Screenshot URLs" hint="One HTTPS URL or /uploads/ path per line.">
                  <Textarea rows={3} className="rounded-xl border-ink/10 bg-white text-sm" value={values.screenshots.join("\n")} onChange={(event) => update("screenshots", event.target.value.split("\n").map((line) => line.trim()).filter(Boolean))} />
                </FormField>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm">
            <h2 className="display-heading text-lg font-semibold text-ink">Publishing</h2>
            <div className="mt-5 space-y-4">
              <FormField label="Status">
                <Select value={values.status} onValueChange={(status) => { if (status === "draft" || status === "published") update("status", status); }}>
                  <SelectTrigger className={inputClass + " w-full px-3"}><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="draft">Draft</SelectItem><SelectItem value="published">Published</SelectItem></SelectContent>
                </Select>
              </FormField>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#fff9eb] p-4">
                <input type="checkbox" checked={values.featured} onChange={(event) => update("featured", event.target.checked)} className="mt-0.5 size-4 accent-[#9b711e]" />
                <span><span className="block text-sm font-semibold text-ink">Featured project</span><span className="mt-1 block text-xs leading-5 text-slate-600">Show this project in the home-page work section.</span></span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink/8 bg-white p-4">
                <input type="checkbox" checked={!values.isSample} onChange={(event) => update("isSample", !event.target.checked)} className="mt-0.5 size-4 accent-emerald-700" />
                <span><span className="block text-sm font-semibold text-ink">Real client project</span><span className="mt-1 block text-xs leading-5 text-slate-600">Hide the &quot;Editable sample&quot; badge and allow this case study to be indexed when published.</span></span>
              </label>
              {project?.isSample && <p className="rounded-xl border border-gold/40 bg-[#fff9eb] p-3 text-xs leading-5 text-[#805b1c]">This is starter sample content. Replace it with accurate, client-approved details before keeping it published.</p>}
            </div>
          </section>
          <section className="rounded-2xl bg-ink p-5 text-white">
            <p className="eyebrow text-gold">BEFORE PUBLISHING</p>
            <ul className="mt-4 space-y-3 text-xs leading-5 text-white/70">
              <li>• Remove client-identifying details unless approved.</li>
              <li>• Use only verified, supportable results.</li>
              <li>• Test screenshots and demo URLs in a private window.</li>
            </ul>
          </section>
          <Button type="button" variant="outline" className="h-10 w-full rounded-full border-ink/10 bg-white" onClick={() => router.push("/admin")}><X size={15} /> Cancel and return to dashboard</Button>
        </aside>
      </div>
    </form>
  );
}

function FormField({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-ink">{label}</label>
      {children}
      {hint && <p className="text-xs leading-5 text-slate-500">{hint}</p>}
    </div>
  );
}
