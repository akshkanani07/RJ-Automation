"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type AdminTestimonial = {
  id: string;
  name: string;
  quote: string;
  approvedByClient: boolean;
  published: boolean;
  createdAt: string;
};

type TestimonialForm = Pick<AdminTestimonial, "name" | "quote" | "approvedByClient" | "published">;
const emptyForm: TestimonialForm = { name: "", quote: "", approvedByClient: false, published: false };

export function TestimonialManager({ testimonials }: { testimonials: AdminTestimonial[] }) {
  const router = useRouter();
  const [form, setForm] = useState<TestimonialForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function startEdit(item: AdminTestimonial) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      quote: item.quote,
      approvedByClient: item.approvedByClient,
      published: item.published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const response = await fetch(editingId ? `/api/admin/testimonials/${encodeURIComponent(editingId)}` : "/api/admin/testimonials", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Testimonial could not be saved.");
      toast.success(form.published ? "Approved testimonial published." : "Testimonial saved as a draft.");
      resetForm();
      router.refresh();
    } catch (error: unknown) {
      toast.error("Could not save testimonial", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function remove(item: AdminTestimonial) {
    if (!window.confirm(`Delete the testimonial from ${item.name}?`)) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/testimonials/${encodeURIComponent(item.id)}`, { method: "DELETE" });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Testimonial could not be deleted.");
      toast.success("Testimonial deleted.");
      router.refresh();
    } catch (error: unknown) {
      toast.error("Could not delete testimonial", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <form onSubmit={save} className="h-fit space-y-5 rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-7">
        <div>
          <p className="eyebrow text-emerald-800">{editingId ? "EDIT TESTIMONIAL" : "NEW TESTIMONIAL"}</p>
          <h2 className="display-heading mt-2 text-xl font-semibold text-ink">{editingId ? "Update client feedback" : "Add client-approved feedback"}</h2>
        </div>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Client name, exactly as it should appear
          <Input required maxLength={100} value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className="h-11" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Approved quote
          <Textarea required minLength={10} maxLength={2000} rows={6} value={form.quote} onChange={(event) => setForm((current) => ({ ...current, quote: event.target.value }))} />
          <span className="text-xs font-normal text-slate-500">{form.quote.length}/2,000 characters</span>
        </label>
        <label className="flex items-start gap-3 rounded-xl border border-ink/10 bg-mist p-4 text-sm leading-6 text-ink">
          <input
            type="checkbox"
            checked={form.approvedByClient}
            onChange={(event) => setForm((current) => ({
              ...current,
              approvedByClient: event.target.checked,
              published: event.target.checked ? current.published : false,
            }))}
            className="mt-1 size-4 accent-emerald-700"
          />
          <span>I have the client’s approval to publish this quote and name.</span>
        </label>
        <label className={`flex min-h-11 items-center gap-3 text-sm font-medium ${form.approvedByClient ? "text-ink" : "text-slate-600"}`}>
          <input
            type="checkbox"
            checked={form.published}
            disabled={!form.approvedByClient}
            onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))}
            className="size-4 accent-emerald-700"
          />
          Publish on the home page
        </label>
        {!form.approvedByClient && <p className="text-xs text-slate-500">The publish option stays disabled until client approval is recorded.</p>}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={busy} className="h-11 gap-2 rounded-full px-5">
            {busy ? <LoaderCircle size={16} className="animate-spin" /> : editingId ? <Check size={16} /> : <Plus size={16} />}
            {editingId ? "Save changes" : "Save testimonial"}
          </Button>
          {editingId && <Button type="button" variant="outline" disabled={busy} onClick={resetForm} className="h-11 rounded-full px-5">Cancel</Button>}
        </div>
      </form>

      <section aria-label="Saved testimonials" className="space-y-4">
        {testimonials.length ? testimonials.map((item) => (
          <article key={item.id} className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-ink">{item.name}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant={item.approvedByClient ? "secondary" : "outline"}>{item.approvedByClient ? "Client approved" : "Approval needed"}</Badge>
                  <Badge variant={item.published ? "default" : "outline"}>{item.published ? "Published" : "Draft"}</Badge>
                </div>
              </div>
              <time className="text-xs text-slate-500">{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(item.createdAt))}</time>
            </div>
            <blockquote className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">“{item.quote}”</blockquote>
            <div className="mt-4 flex gap-2 border-t border-ink/8 pt-4">
              <Button type="button" variant="outline" disabled={busy} onClick={() => startEdit(item)} className="min-h-11 px-4"><Pencil size={14} /> Edit</Button>
              <Button type="button" variant="destructive" disabled={busy} onClick={() => void remove(item)} className="min-h-11 px-4"><Trash2 size={14} /> Delete</Button>
            </div>
          </article>
        )) : (
          <div className="rounded-2xl border border-dashed border-ink/15 bg-white p-8 text-center">
            <h2 className="display-heading font-semibold text-ink">No testimonials yet</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Only feedback entered here and explicitly approved by the client can be published.</p>
          </div>
        )}
      </section>
    </div>
  );
}
