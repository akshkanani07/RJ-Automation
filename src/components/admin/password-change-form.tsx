"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PasswordChangeForm() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (newPassword.length < 12) {
      setError("Use a new password with at least 12 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("The new password and confirmation do not match.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok) throw new Error(result.error || "The password could not be changed.");
      toast.success("Password updated. Please sign in again.");
      router.replace("/admin/login?passwordChanged=1");
      router.refresh();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "The password could not be changed.";
      setError(message);
      toast.error("Password update failed", { description: message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5">
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-ink">Current password</span>
        <Input type="password" autoComplete="current-password" required maxLength={200} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className="h-12 rounded-xl border-ink/10 bg-white" />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-ink">New password</span>
        <Input type="password" autoComplete="new-password" required minLength={12} maxLength={200} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="h-12 rounded-xl border-ink/10 bg-white" />
        <span className="block text-xs text-slate-500">Use at least 12 characters.</span>
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-ink">Confirm new password</span>
        <Input type="password" autoComplete="new-password" required minLength={12} maxLength={200} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="h-12 rounded-xl border-ink/10 bg-white" />
      </label>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <Button type="submit" disabled={busy} className="h-11 rounded-full px-5">
        {busy ? <LoaderCircle size={16} className="animate-spin" /> : <LockKeyhole size={15} />}
        {busy ? "Updating password…" : "Update password"}
      </Button>
    </form>
  );
}
