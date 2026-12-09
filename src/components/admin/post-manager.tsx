"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, FileText, LoaderCircle, Pencil, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { MarkdownContent } from "@/components/markdown-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type AdminPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  seoTitle: string | null;
  seoDescription: string | null;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
};

type PostForm = Pick<AdminPost, "title" | "slug" | "excerpt" | "content" | "published"> & {
  seoTitle: string;
  seoDescription: string;
};

const emptyForm: PostForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  seoTitle: "",
  seoDescription: "",
  published: false,
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 160);
}

export function PostManager({ posts }: { posts: AdminPost[] }) {
  const router = useRouter();
  const [form, setForm] = useState<PostForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugEdited, setSlugEdited] = useState(false);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);

  function startEdit(post: AdminPost) {
    setEditingId(post.id);
    setSlugEdited(true);
    setPreview(false);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      seoTitle: post.seoTitle ?? "",
      seoDescription: post.seoDescription ?? "",
      published: post.published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setSlugEdited(false);
    setPreview(false);
    setForm(emptyForm);
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const response = await fetch(editingId ? `/api/admin/posts/${encodeURIComponent(editingId)}` : "/api/admin/posts", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Insight could not be saved.");
      toast.success(form.published ? "Insight published." : "Insight saved as a draft.");
      resetForm();
      router.refresh();
    } catch (error: unknown) {
      toast.error("Could not save insight", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function remove(post: AdminPost) {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/posts/${encodeURIComponent(post.id)}`, { method: "DELETE" });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Insight could not be deleted.");
      toast.success("Insight deleted.");
      router.refresh();
    } catch (error: unknown) {
      toast.error("Could not delete insight", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <form onSubmit={save} className="space-y-5 rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-emerald-800">{editingId ? "EDIT INSIGHT" : "NEW INSIGHT"}</p>
            <h2 className="display-heading mt-2 text-xl font-semibold text-ink">{editingId ? "Edit article" : "Write an article"}</h2>
          </div>
          <Button type="button" variant="outline" onClick={() => setPreview((current) => !current)} className="min-h-11 gap-2 px-4">
            {preview ? <FileText size={14} /> : <Eye size={14} />}
            {preview ? "Edit Markdown" : "Preview"}
          </Button>
        </div>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Title
          <Input required minLength={3} maxLength={140} value={form.title} onChange={(event) => {
            const title = event.target.value;
            setForm((current) => ({ ...current, title, slug: slugEdited ? current.slug : slugify(title) }));
          }} className="h-11" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          URL slug
          <Input required minLength={3} maxLength={160} pattern="[a-z0-9]+(-[a-z0-9]+)*" value={form.slug} onChange={(event) => {
            setSlugEdited(true);
            setForm((current) => ({ ...current, slug: event.target.value }));
          }} className="h-11" />
          <span className="text-xs font-normal text-slate-500">Public URL: /insights/{form.slug || "your-article"}</span>
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Short summary
          <Textarea required minLength={10} maxLength={300} rows={3} value={form.excerpt} onChange={(event) => setForm((current) => ({ ...current, excerpt: event.target.value }))} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-ink">
            SEO title <span className="font-normal text-slate-500">optional</span>
            <Input maxLength={70} value={form.seoTitle} onChange={(event) => setForm((current) => ({ ...current, seoTitle: event.target.value }))} className="h-11" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-ink">
            SEO description <span className="font-normal text-slate-500">optional</span>
            <Input maxLength={170} value={form.seoDescription} onChange={(event) => setForm((current) => ({ ...current, seoDescription: event.target.value }))} className="h-11" />
          </label>
        </div>
        <div className="grid gap-2 text-sm font-medium text-ink">
          <label htmlFor="insight-markdown">Markdown content</label>
          {preview ? (
            <div className="min-h-64 rounded-xl border border-ink/10 bg-ivory p-5">
              {form.content.trim()
                ? <MarkdownContent content={form.content} />
                : <p className="text-sm text-slate-500">Add Markdown to preview the article.</p>}
            </div>
          ) : (
            <Textarea
              id="insight-markdown"
              required
              minLength={20}
              maxLength={50000}
              rows={16}
              value={form.content}
              onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))}
              placeholder={"## Start with the process\n\nWrite useful, practical guidance. Markdown is supported."}
              className="font-mono text-sm leading-6"
            />
          )}
          {!preview && <span className="text-xs font-normal text-slate-500">{form.content.length.toLocaleString()}/50,000 characters · raw HTML is not rendered</span>}
        </div>
        <label className="flex items-start gap-3 rounded-xl border border-ink/10 bg-mist p-4 text-sm leading-6 text-ink">
          <input type="checkbox" checked={form.published} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} className="mt-1 size-4 accent-emerald-700" />
          <span><strong>Publish now</strong><br />Drafts remain private and are never included in the public page or sitemap.</span>
        </label>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={busy} className="h-11 gap-2 rounded-full px-5">
            {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
            {form.published ? "Save and publish" : "Save draft"}
          </Button>
          {editingId && <Button type="button" variant="outline" disabled={busy} onClick={resetForm} className="h-11 rounded-full px-5">Cancel</Button>}
        </div>
      </form>

      <section aria-label="Saved insights" className="space-y-4">
        {posts.length ? posts.map((post) => (
          <article key={post.id} className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-ink">{post.title}</h3>
                <p className="mt-1 text-xs text-slate-500">/insights/{post.slug}</p>
                <div className="mt-2"><Badge variant={post.published ? "default" : "outline"}>{post.published ? "Published" : "Draft"}</Badge></div>
              </div>
              <time className="text-xs text-slate-500">{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(post.createdAt))}</time>
            </div>
            <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/8 pt-4">
              <Button type="button" variant="outline" disabled={busy} onClick={() => startEdit(post)} className="min-h-11 px-4"><Pencil size={14} /> Edit</Button>
              {post.published && <Link href={`/insights/${encodeURIComponent(post.slug)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-ink/10 px-3 text-sm font-medium text-ink hover:bg-mist">View public page</Link>}
              <Button type="button" variant="destructive" disabled={busy} onClick={() => void remove(post)} className="min-h-11 px-4"><Trash2 size={14} /> Delete</Button>
            </div>
          </article>
        )) : (
          <div className="rounded-2xl border border-dashed border-ink/15 bg-white p-8 text-center">
            <h2 className="display-heading font-semibold text-ink">No articles yet</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Save a draft to continue later, or publish a useful insight when it is ready.</p>
          </div>
        )}
      </section>
    </div>
  );
}
