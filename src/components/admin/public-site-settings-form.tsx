"use client";

import { useState } from "react";
import { LoaderCircle, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { PublicSiteSettings } from "@/lib/site-settings";

export function PublicSiteSettingsForm({ initialSettings }: { initialSettings: PublicSiteSettings }) {
  const [settings, setSettings] = useState(initialSettings);
  const [busy, setBusy] = useState(false);

  function updateField(field: Exclude<keyof PublicSiteSettings, "stats">, value: string) {
    setSettings((current) => ({ ...current, [field]: value }));
  }

  function updateStat(index: number, field: "value" | "label", value: string) {
    setSettings((current) => ({
      ...current,
      stats: current.stats.map((stat, statIndex) => (
        statIndex === index ? { ...stat, [field]: value } : stat
      )),
    }));
  }

  function removeStat(index: number) {
    setSettings((current) => ({
      ...current,
      stats: current.stats.filter((_, statIndex) => statIndex !== index),
    }));
  }

  function addStat() {
    setSettings((current) => (
      current.stats.length >= 6
        ? current
        : { ...current, stats: [...current.stats, { value: "", label: "" }] }
    ));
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
      <label className="grid gap-2 text-sm font-medium text-ink">
        Founder name
        <Input required maxLength={100} value={settings.founderName} onChange={(event) => updateField("founderName", event.target.value)} className="h-11" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Founder role
        <Input required maxLength={120} value={settings.founderRole} onChange={(event) => updateField("founderRole", event.target.value)} className="h-11" />
      </label>
      <fieldset className="space-y-4 rounded-2xl border border-ink/8 bg-mist p-4 sm:p-5">
        <legend className="px-1 text-sm font-semibold text-ink">Homepage stats</legend>
        <p className="text-sm leading-6 text-slate-600">Use only accurate, supportable statements. Numeric values animate on the public homepage; non-numeric values remain static.</p>
        {settings.stats.map((stat, index) => (
          <div key={index} className="grid gap-3 rounded-xl border border-ink/8 bg-white p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <label className="grid gap-2 text-sm font-medium text-ink">
              Value {index + 1}
              <Input required maxLength={40} value={stat.value} onChange={(event) => updateStat(index, "value", event.target.value)} className="h-11" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-ink">
              Label
              <Input required maxLength={80} value={stat.label} onChange={(event) => updateStat(index, "label", event.target.value)} className="h-11" />
            </label>
            <Button type="button" variant="outline" aria-label={`Remove stat ${index + 1}`} onClick={() => removeStat(index)} className="min-h-11 gap-2 rounded-full px-4">
              <Trash2 size={15} /> Remove
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" disabled={settings.stats.length >= 6} onClick={addStat} className="min-h-11 gap-2 rounded-full px-4">
          <Plus size={15} /> Add stat
        </Button>
      </fieldset>
      <Button type="submit" disabled={busy} className="h-11 gap-2 rounded-full px-5">
        {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
        Save public content
      </Button>
      <p className="text-xs leading-5 text-slate-500">Secrets, authentication, booking links, and social URLs remain in environment variables.</p>
    </form>
  );
}
