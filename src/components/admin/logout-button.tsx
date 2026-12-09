"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function logout() {
    setBusy(true);
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) {
        toast.error("Could not sign out. Please try again.");
        return;
      }
      router.replace("/admin/login");
      router.refresh();
    } catch (error: unknown) {
      console.error("Could not complete admin sign out.", error);
      toast.error("Could not sign out. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  return <Button type="button" variant="outline" disabled={busy} onClick={logout} className="min-h-11 rounded-full border-ink/10 bg-white px-4"><LogOut size={15} /> {busy ? "Signing out…" : "Sign out"}</Button>;
}
