import type { Metadata } from "next";
import { ArrowDown, CalendarDays, Clock3, Mail, MapPin, Phone } from "lucide-react";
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
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <WhatsAppButton appearance="pill" size="lg" />
              <a href="#inquiry-form" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                Or fill in the inquiry form <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory pb-6 pt-8 sm:pb-8 sm:pt-10" aria-labelledby="what-happens-next">
        <div className="section-wrap">
          <p className="eyebrow text-emerald-800">A SIMPLE FIRST CONVERSATION</p>
          <h2 id="what-happens-next" className="display-heading mt-3 text-2xl font-semibold text-ink sm:text-3xl">What happens next</h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-3">
            {[
              "You send a message",
              "I reply personally",
              "We agree a small first step",
            ].map((step, index) => (
              <li key={step} className="flex min-h-16 items-center gap-3 rounded-2xl border border-ink/8 bg-white p-3 sm:min-h-20 sm:gap-4 sm:p-5">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald/10 font-mono text-sm font-semibold text-emerald-900">{`0${index + 1}`}</span>
                <span className="text-sm font-semibold text-ink">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-ivory pb-14 pt-1 sm:pb-20 sm:pt-2">
        <div className="section-wrap grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div id="inquiry-form" className="scroll-mt-24 rounded-[1.75rem] border border-ink/8 bg-white p-6 shadow-[0_20px_55px_rgba(11,16,32,0.06)] sm:p-9">
            <p className="eyebrow text-emerald-800">SEND AN INQUIRY</p>
            <h2 className="display-heading mt-3 text-2xl font-semibold text-ink sm:text-3xl">What would you like to make easier?</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Add a little context and your message will open in WhatsApp, ready for you to send.</p>
            <div className="mt-7"><ContactForm /></div>
            <p className="mt-4 px-1 text-xs leading-5 text-slate-500">For your privacy, don’t send passwords, API keys, or sensitive customer information in this form.</p>
          </div>
          <aside className="space-y-5">
            <div className="rounded-[1.75rem] bg-mist p-6 sm:p-8">
              <p className="eyebrow text-violet">DIRECT CONTACT</p>
              <div className="mt-5 space-y-2">
                {settings.phone && (
                  <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} aria-label={`Call ${settings.phone}`} className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl bg-white/75 p-3 text-sm text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-violet"><Phone size={16} /></span>
                    <span className="min-w-0">{settings.phone}</span>
                  </a>
                )}
                {settings.email && (
                  <a href={`mailto:${settings.email}`} aria-label={`Email ${settings.email}`} className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl bg-white/75 p-3 text-sm text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-violet"><Mail size={16} /></span>
                    <span className="min-w-0 break-all">{settings.email}</span>
                  </a>
                )}
                <div className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl bg-white/75 p-3 text-sm text-slate-700">
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-violet"><MapPin size={16} /></span>
                  <span className="min-w-0">{settings.location}</span>
                </div>
                {settings.workingHours.trim() && (
                  <div className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl bg-white/75 p-3 text-sm text-slate-700">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-violet"><Clock3 size={16} /></span>
                    <span className="min-w-0">{settings.workingHours}</span>
                  </div>
                )}
              </div>
              {settings.workingHours.trim() && (
                <p className="mt-4 rounded-xl border border-ink/5 bg-white/55 p-4 text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-ink">Response timing:</span> I aim to reply during these working hours; timing can vary.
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
          </aside>
        </div>
      </section>
    </>
  );
}
