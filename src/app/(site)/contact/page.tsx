import type { Metadata } from "next";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Tell RJ Automation about the repetitive work you want to improve. Start with a no-pressure conversation.",
  pathname: "/contact",
});

export default async function ContactPage() {
  const settings = await getPublicSiteSettings();
  return (
    <>
      <section className="bg-mist py-10 sm:py-14">
        <div className="section-wrap">
          <div className="dark-surface rounded-[2rem] p-7 sm:p-10">
            <p className="eyebrow text-gold">CONTACT / START WITH A CONVERSATION</p>
            <h1 className="display-heading mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">Tell me what’s taking longer than it should.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">No polished brief needed. Share what your team repeats, where information gets stuck, or the AI idea you’re curious about. I’ll reply personally.</p>
          </div>
        </div>
      </section>
      <section className="bg-ivory py-10 sm:py-12" aria-labelledby="what-happens-next">
        <div className="section-wrap">
          <p className="eyebrow text-emerald-800">A SIMPLE FIRST CONVERSATION</p>
          <h2 id="what-happens-next" className="display-heading mt-3 text-2xl font-semibold text-ink sm:text-3xl">What happens next</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "You send a message",
              "I reply personally",
              "We agree a small first step",
            ].map((step, index) => (
              <li key={step} className="flex min-h-20 items-center gap-4 rounded-2xl border border-ink/8 bg-white p-5">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald/10 font-mono text-sm font-semibold text-emerald-900">{`0${index + 1}`}</span>
                <span className="text-sm font-semibold text-ink">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-ivory py-14 sm:py-20">
        <div className="section-wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="rounded-[1.75rem] border border-ink/8 bg-white p-6 shadow-[0_20px_55px_rgba(11,16,32,0.06)] sm:p-9">
            <p className="eyebrow text-emerald-800">WHATSAPP / INQUIRY FORM</p>
            <h2 className="display-heading mt-3 text-2xl font-semibold text-ink sm:text-3xl">What would you like to make easier?</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Add a little context and your message will open in WhatsApp, ready for you to send.</p>
            <p className="mt-5 text-sm font-medium text-slate-700">Prefer to message directly?</p>
            <div className="mt-3"><WhatsAppButton appearance="pill" size="lg" /></div>
            <div className="mt-7"><ContactForm /></div>
          </div>
          <aside className="space-y-5">
            <div className="rounded-[1.75rem] bg-mist p-6 sm:p-8">
              <p className="eyebrow text-violet">DIRECT CONTACT</p>
              <div className="mt-5 space-y-4">
                {settings.phone && (
                  <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="inline-flex min-h-11 items-center text-sm text-ink underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">{settings.phone}</a>
                )}
                {settings.email && <a href={`mailto:${settings.email}`} className="inline-flex min-h-11 items-center text-sm text-ink underline-offset-4 hover:underline">{settings.email}</a>}
                <div className="flex items-start gap-3 text-sm text-slate-600"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-violet"><MapPin size={17} /></span><span className="pt-2">{settings.location}</span></div>
                {settings.workingHours.trim() && <div className="flex items-start gap-3 text-sm text-slate-600"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-violet"><Clock3 size={17} /></span><span className="pt-2">{settings.workingHours}</span></div>}
              </div>
              {settings.workingHours.trim() && (
                <p className="mt-5 text-sm leading-6 text-slate-700">
                  Response timing: I aim to reply during {settings.workingHours}; timing can vary.
                </p>
              )}
            </div>
            {site.calUrl && (
              <div className="overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#e6f5ee] text-emerald-800"><CalendarDays size={18} /></span>
                  <div><p className="eyebrow text-emerald-800">BOOK A CALL</p><p className="mt-1 text-sm font-semibold text-ink">A short, no-pressure introduction</p></div>
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-600">Prefer a call? Use the form to send your preferred time and I&apos;ll arrange it directly.</p>
                <iframe title="Book a call with RJ Automation" src={site.calUrl} className="mt-5 h-[480px] w-full rounded-xl border border-ink/8 bg-ivory" loading="lazy" />
              </div>
            )}
            <section className="rounded-[1.75rem] border border-ink/8 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="contact-faq">
              <p className="eyebrow text-violet">A FEW QUICK ANSWERS</p>
              <h2 id="contact-faq" className="display-heading mt-3 text-2xl font-semibold text-ink">Frequently asked questions</h2>
              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-ink">Do I need a detailed brief?</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">No. A short description of the repeated work is enough to start.</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink">What kinds of work can we discuss?</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">Workflow automation, AI assistants, messaging, data tasks, integrations, and focused internal tools.</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink">Will every task be automated?</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">Not necessarily. We can first check whether the task has a clear, repeatable process and whether automation is a good fit.</p>
                </div>
              </div>
            </section>
            <p className="px-1 text-xs leading-5 text-slate-500">For your privacy, don’t send passwords, API keys, or sensitive customer information in this form.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
