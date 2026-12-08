"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LogoutButton() {
  const router = useRouter();
  async function logout() {
    const response = await fetch("/api/admin/logout", { method: "POST" });
    if (!response.ok) {
      toast.error("Could not sign out. Please try again.");
      return;
    }
    router.replace("/admin/login");
    router.refresh();
  }
  return <Button type="button" variant="outline" onClick={logout} className="h-10 rounded-full border-ink/10 bg-white px-4"><LogOut size={15} /> Sign out</Button>;
}
