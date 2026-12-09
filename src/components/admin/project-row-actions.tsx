"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit3, Eye, EyeOff, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function ProjectRowActions({ id, slug, published, featured, title }: { id: string; slug: string; published: boolean; featured: boolean; title: string }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function update(action: "published" | "featured" | "delete", value?: boolean) {
    setBusy(true);
    try {
      const response = await fetch("/api/admin/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action === "delete" ? { action, id } : { action, id, value }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Project could not be updated.");
      toast.success(action === "delete" ? "Project deleted." : "Project updated.");
      setConfirmOpen(false);
      router.refresh();
    } catch (error) {
      toast.error("Action failed", { description: error instanceof Error ? error.message : "Please try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      <Button type="button" variant="ghost" size="icon" className="size-11 rounded-xl" aria-label={published ? "Unpublish project" : "Publish project"} title={published ? "Unpublish" : "Publish"} disabled={busy} onClick={() => update("published", !published)}>
        {published ? <Eye size={15} /> : <EyeOff size={15} />}
      </Button>
      <Button type="button" variant="ghost" size="icon" className="size-11 rounded-xl" aria-label={featured ? "Remove featured status" : "Feature project"} title={featured ? "Unfeature" : "Feature"} disabled={busy} onClick={() => update("featured", !featured)}>
        <Star size={15} className={featured ? "fill-gold text-[#9b711e]" : ""} />
      </Button>
      <Button render={<Link href={`/admin/projects/${id}/edit`} />} variant="ghost" size="icon" className="size-11 rounded-xl" aria-label={`Edit ${title}`} title="Edit"><Edit3 size={15} /></Button>
      {published && <Link href={`/work/${slug}`} target="_blank" aria-label={`Preview ${title}`} className="grid size-11 place-items-center rounded-xl text-slate-600 hover:bg-mist"><Eye size={15} /></Link>}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <Button type="button" variant="ghost" size="icon" className="size-11 rounded-xl" aria-label={`Delete ${title}`} title="Delete" onClick={() => setConfirmOpen(true)}><Trash2 size={15} className="text-red-700" /></Button>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this project?</DialogTitle>
            <DialogDescription>“{title}” will be permanently removed. This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button type="button" variant="destructive" disabled={busy} onClick={() => update("delete")}>Delete project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
