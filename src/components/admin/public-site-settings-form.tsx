"use client";

import { useState } from "react";
import { LoaderCircle, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { PublicSiteSettings } from "@/lib/site-settings";

export function PublicSiteSettingsForm({ initialSettings }: { initialSettings: PublicSiteSettings }) {
  const [settings, setSettings] = useState(initialSettings);
  const [busy, setBusy] = useState(false);

  function updateField(field: keyof PublicSiteSettings, value: string) {
    setSettings((current) => ({ ...current, [field]: value }));
  }

  async function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const response = await fetch("/api/admin/site-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Site settings could not be saved.");
      toast.success("Public site settings saved.");
    } catch (error: unknown) {
      toast.error("Could not save site settings", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={saveSettings} className="space-y-5">
      <label className="grid gap-2 text-sm font-medium text-ink">
        Public contact email
        <Input type="email" maxLength={254} value={settings.email} onChange={(event) => updateField("email", event.target.value)} placeholder="hello@example.com" className="h-11" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Phone number
        <Input type="tel" required maxLength={40} value={settings.phone} onChange={(event) => updateField("phone", event.target.value)} className="h-11" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Location
        <Input required maxLength={120} value={settings.location} onChange={(event) => updateField("location", event.target.value)} className="h-11" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Working hours
        <Input required maxLength={120} value={settings.workingHours} onChange={(event) => updateField("workingHours", event.target.value)} className="h-11" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Short about copy
        <Textarea required minLength={20} maxLength={1200} rows={5} value={settings.aboutCopy} onChange={(event) => updateField("aboutCopy", event.target.value)} />
        <span className="text-xs font-normal text-slate-500">{settings.aboutCopy.length}/1,200 characters</span>
      </label>
      <Button type="submit" disabled={busy} className="h-11 gap-2 rounded-full px-5">
        {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
        Save public content
      </Button>
      <p className="text-xs leading-5 text-slate-500">Secrets, authentication, booking links, and social URLs remain in environment variables.</p>
    </form>
  );
}
