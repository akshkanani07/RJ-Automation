"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, LoaderCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { inquiryStatusSchema } from "@/lib/admin-content-schemas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type ContactInboxMessage = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  status: "NEW" | "CONTACTED" | "CLOSED";
  notes: string | null;
  createdAt: string;
};

export function ContactInbox({ messages, total }: { messages: ContactInboxMessage[]; total: number }) {
  return (
    <section aria-labelledby="contact-inbox-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow text-violet">PRIVATE / OWNER ONLY</p>
          <h2 id="contact-inbox-heading" className="display-heading mt-2 text-2xl font-semibold text-ink">
            Website inquiries
          </h2>
        </div>
        <p className="text-xs text-slate-600">Showing {messages.length} of {total} inquiries</p>
      </div>

      {messages.length ? (
        <div className="mt-5 grid gap-3">
          {messages.map((message) => <ContactMessageCard key={message.id} message={message} />)}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-ink/15 bg-white px-6 py-10 text-center">
          <h3 className="display-heading text-lg font-semibold text-ink">No stored inquiries yet.</h3>
          <p className="mt-2 text-sm text-slate-600">New website inquiries will appear here when database storage is configured.</p>
        </div>
      )}
    </section>
  );
}

function ContactMessageCard({ message }: { message: ContactInboxMessage }) {
  const router = useRouter();
  const [dialogMode, setDialogMode] = useState<"details" | "delete" | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<ContactInboxMessage["status"]>(message.status);
  const [notes, setNotes] = useState(message.notes ?? "");
  const date = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(message.createdAt));

  async function deleteMessage() {
    setBusy(true);
    try {
      const response = await fetch(
        `/api/admin/contact-messages/${encodeURIComponent(message.id)}`,
        { method: "DELETE" },
      );
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Inquiry could not be deleted.");
      toast.success("Inquiry deleted.");
      setDialogMode(null);
      router.refresh();
    } catch (error: unknown) {
      toast.error("Could not delete inquiry", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function saveUpdates() {
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/contact-messages/${encodeURIComponent(message.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Inquiry could not be updated.");
      toast.success("Inquiry updated.");
      setDialogMode(null);
      router.refresh();
    } catch (error: unknown) {
      toast.error("Could not update inquiry", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-ink">{message.name}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{message.service}</Badge>
            <Badge variant={message.status === "CLOSED" ? "outline" : "secondary"}>{message.status}</Badge>
            {message.budget && <span className="text-xs text-slate-500">{message.budget}</span>}
          </div>
        </div>
        <time dateTime={message.createdAt} className="shrink-0 text-xs text-slate-600">{date}</time>
      </div>
      <p className="mt-4 line-clamp-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">{message.message}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 pt-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
          {message.phone && <a className="hover:text-ink hover:underline" href={`tel:${message.phone.replace(/[^\d+]/g, "")}`}>{message.phone}</a>}
          {message.email && <a className="break-all hover:text-ink hover:underline" href={`mailto:${message.email}`}>{message.email}</a>}
          {message.company && <span>{message.company}</span>}
        </div>
        <Button type="button" variant="outline" onClick={() => {
          setStatus(message.status);
          setNotes(message.notes ?? "");
          setDialogMode("details");
        }} className="min-h-11 rounded-full px-4">
          <Eye size={14} /> View
        </Button>
      </div>

      <Dialog open={dialogMode !== null} onOpenChange={(open) => setDialogMode(open ? dialogMode : null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          {dialogMode === "details" ? (
            <>
              <DialogHeader>
                <DialogTitle className="display-heading text-xl font-semibold text-ink">{message.name}</DialogTitle>
                <DialogDescription>{date} · {message.service}</DialogDescription>
              </DialogHeader>
              <dl className="grid gap-3 rounded-xl bg-mist p-4 text-sm sm:grid-cols-2">
                {message.phone && <div><dt className="text-xs text-slate-600">Phone</dt><dd className="mt-1 break-all text-ink">{message.phone}</dd></div>}
                {message.email && <div><dt className="text-xs text-slate-600">Email</dt><dd className="mt-1 break-all text-ink">{message.email}</dd></div>}
                {message.company && <div><dt className="text-xs text-slate-600">Company</dt><dd className="mt-1 text-ink">{message.company}</dd></div>}
                {message.budget && <div><dt className="text-xs text-slate-600">Budget</dt><dd className="mt-1 text-ink">{message.budget}</dd></div>}
              </dl>
              <div>
                <h4 className="text-sm font-semibold text-ink">Requirement</h4>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">{message.message}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-ink">
                  Status
                  <select
                    value={status}
                    onChange={(event) => {
                      const parsed = inquiryStatusSchema.safeParse(event.target.value);
                      if (parsed.success) setStatus(parsed.data);
                    }}
                    className="h-11 rounded-lg border border-ink/15 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
                  >
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium text-ink sm:col-span-2">
                  Private owner notes
                  <textarea
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    maxLength={5000}
                    rows={4}
                    className="w-full rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
                    placeholder="Add follow-up context for yourself"
                  />
                </label>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" className="min-h-11" onClick={() => setDialogMode(null)}>Close</Button>
                <Button type="button" disabled={busy} className="min-h-11" onClick={() => void saveUpdates()}>
                  {busy ? <LoaderCircle size={14} className="animate-spin" /> : null}
                  Save updates
                </Button>
                <Button type="button" variant="destructive" disabled={busy} className="min-h-11" onClick={() => setDialogMode("delete")}>
                  <Trash2 size={14} /> Delete
                </Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Delete this inquiry?</DialogTitle>
                <DialogDescription>This permanently removes the inquiry submitted by {message.name}.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button type="button" variant="outline" disabled={busy} className="min-h-11" onClick={() => setDialogMode("details")}>Keep inquiry</Button>
                <Button type="button" variant="destructive" disabled={busy} className="min-h-11" onClick={() => void deleteMessage()}>
                  {busy ? <LoaderCircle size={14} className="animate-spin" /> : <Trash2 size={14} />}
                  Delete permanently
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
}
