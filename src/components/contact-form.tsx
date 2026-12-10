"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { contactSchema, type ContactFormData, type ContactFormValues } from "@/lib/contact-schema";
import { trackWhatsAppInquiryStarted } from "@/lib/conversion-events";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const fields = "h-11 rounded-xl border-ink/10 bg-white text-sm placeholder:text-slate-600 focus-visible:ring-emerald/30";
const services = [
  "Workflow automation",
  "AI assistant or chatbot",
  "WhatsApp or email automation",
  "Lead generation and CRM",
  "Data or spreadsheet automation",
  "Custom internal tool",
  "Not sure yet",
];
const budgets = ["Under ₹25,000", "₹25,000–₹75,000", "₹75,000–₹2,00,000", "₹2,00,000+", "Let’s discuss"];

async function persistInquiry(values: ContactFormData): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    keepalive: true,
  });
  const result = await response.json() as { error?: string };
  if (!response.ok) throw new Error(result.error || `Inquiry persistence failed (${response.status}).`);
}

export function ContactForm() {
  const [whatsAppResult, setWhatsAppResult] = useState<
    { kind: "opened" } | { kind: "blocked"; link: string; copied: boolean; copyError?: string } | null
  >(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const { register, control, getValues, reset, trigger, formState: { errors } } = useForm<ContactFormValues, unknown, ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", company: "", service: "", budget: "", message: "", website: "" },
  });

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(getValues());
    if (!parsed.success) {
      void trigger();
      return;
    }

    const values = parsed.data;
    if (values.website) {
      toast.error("Please check your details and try again.");
      return;
    }
    setWhatsAppResult(null);
    setSaveError(null);

    const link = buildWhatsAppLink({
      type: "contact",
      name: values.name,
      phone: values.phone,
      email: values.email,
      company: values.company,
      serviceName: values.service,
      budget: values.budget,
      message: values.message,
    });
    const popup = window.open("about:blank", "_blank");
    trackWhatsAppInquiryStarted("contact");
    if (!popup) {
      setWhatsAppResult({ kind: "blocked", link, copied: false });
      toast("WhatsApp did not open", { description: "Copy the link below to continue your inquiry." });
    } else {
      popup.opener = null;
      popup.location.replace(link);
      setWhatsAppResult({ kind: "opened" });
      toast.success("Opening WhatsApp...");
      reset();
    }

    void persistInquiry(values).catch((error: unknown) => {
      console.error("Inquiry persistence or owner notification did not fully complete.", error);
      setSaveError("Your WhatsApp message is ready, but the website could not save the inquiry details. Please continue in WhatsApp.");
    });
  }

  async function copyWhatsAppLink() {
    if (whatsAppResult?.kind !== "blocked") return;
    try {
      await navigator.clipboard.writeText(whatsAppResult.link);
      setWhatsAppResult({ ...whatsAppResult, copied: true, copyError: undefined });
      toast.success("WhatsApp link copied.");
    } catch (error: unknown) {
      console.error("Could not copy the WhatsApp link.", error);
      setWhatsAppResult({ ...whatsAppResult, copyError: "Could not copy the link. Please try WhatsApp again." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Your name" error={errors.name?.message}><Input id="contact-name" autoComplete="name" placeholder="How should I address you?" className={fields} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} {...register("name")} /></Field>
        <Field id="contact-email" label="Email address" optional error={errors.email?.message}><Input id="contact-email" type="email" autoComplete="email" placeholder="you@company.com" className={fields} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} {...register("email")} /></Field>
        <Field id="contact-phone" label="Phone / WhatsApp" error={errors.phone?.message}><Input id="contact-phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" className={fields} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "contact-phone-error" : undefined} {...register("phone")} /></Field>
        <Field id="contact-company" label="Company" optional><Input id="contact-company" autoComplete="organization" placeholder="Your business name" className={fields} {...register("company")} /></Field>
        <Field id="contact-service" label="What do you need help with?" error={errors.service?.message}>
          <Controller control={control} name="service" render={({ field }) => (
            <Select value={field.value || null} onValueChange={(value) => field.onChange(value ?? "")}>
              <SelectTrigger id="contact-service" className={fields + " w-full px-3"} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "contact-service-error" : undefined}><SelectValue placeholder="Choose a service" /></SelectTrigger>
              <SelectContent>{services.map((service) => <SelectItem key={service} value={service}>{service}</SelectItem>)}</SelectContent>
            </Select>
          )} />
        </Field>
        <Field id="contact-budget" label="Indicative budget" optional>
          <Controller control={control} name="budget" render={({ field }) => (
            <Select value={field.value || null} onValueChange={(value) => field.onChange(value ?? "")}>
              <SelectTrigger id="contact-budget" className={fields + " w-full px-3"}><SelectValue placeholder="Select a range" /></SelectTrigger>
              <SelectContent>{budgets.map((budget) => <SelectItem key={budget} value={budget}>{budget}</SelectItem>)}</SelectContent>
            </Select>
          )} />
        </Field>
      </div>
      <Field id="contact-message" label="Tell me a little about the process" hint="What is repetitive today, and what would a better outcome look like?" error={errors.message?.message}>
        <Textarea id="contact-message" rows={5} placeholder="A few sentences are plenty to get started…" className="min-h-36 resize-y rounded-xl border-ink/10 bg-white text-sm placeholder:text-slate-600 focus-visible:ring-emerald/30" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"} {...register("message")} />
      </Field>
      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <WhatsAppButton type="submit" appearance="pill" size="lg" label="Send inquiry on WhatsApp" />
      <p className="text-xs leading-5 text-slate-500">Your message will open in WhatsApp, just press send there.</p>
      {whatsAppResult?.kind === "opened" && (
        <div className="space-y-2 rounded-xl bg-emerald/10 p-4 text-sm leading-6 text-emerald-950" role="status">
          <p>Your message is ready in WhatsApp. Press Send there to complete your inquiry.</p>
          <Button
            type="button"
            variant="link"
            className="min-h-11 px-0 text-emerald-900"
            onClick={() => {
              setWhatsAppResult(null);
              setSaveError(null);
              reset();
            }}
          >
            Send another message
          </Button>
        </div>
      )}
      {whatsAppResult?.kind === "blocked" && (
        <div className="flex flex-wrap items-center gap-2 text-sm leading-6 text-slate-700" role="status">
          <span>{whatsAppResult.copied ? "WhatsApp did not open; the link has been copied." : "WhatsApp did not open. Copy the link to continue."}</span>
          <Button type="button" variant="link" className="min-h-11 px-2 text-emerald-800" onClick={() => void copyWhatsAppLink()}>Copy link</Button>
          {whatsAppResult.copyError && <span className="w-full text-xs text-red-700">{whatsAppResult.copyError}</span>}
        </div>
      )}
      {saveError && <p className="text-sm leading-6 text-red-700" role="alert">{saveError}</p>}
      <p className="text-xs leading-5 text-slate-500">Please don’t include passwords, API keys, or sensitive customer data.</p>
    </form>
  );
}

function Field({ id, label, optional, hint, error, children }: { id: string; label: string; optional?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-ink">{label}{optional && <span className="ml-1 font-normal text-slate-600">(optional)</span>}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="text-xs text-slate-500">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-xs font-medium text-red-700" role="alert">{error}</p>}
    </div>
  );
}
