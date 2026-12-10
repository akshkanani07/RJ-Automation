import type { Metadata } from "next";
import { HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { FounderCard } from "@/components/founder-card";
import { DashboardMockup } from "@/components/product-mockups";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Meet Mr. Jeet Rabadiya, founder of RJ Automation: an independent partner focused on practical systems and clear handovers.",
  pathname: "/about",
});

const principles = [
  { icon: Lightbulb, title: "Make the useful thing simple", description: "I look for the smallest dependable improvement before proposing a bigger system." },
  { icon: HeartHandshake, title: "Build with the people who use it", description: "The best workflow is one your team understands, trusts, and can shape as the business changes." },
  { icon: ShieldCheck, title: "Keep people in control", description: "AI can draft, sort, and surface context. Important decisions still have a visible human checkpoint." },
];

export default async function AboutPage() {
  const settings = await getPublicSiteSettings();
  return (
    <>
      <section className="bg-mist py-10 sm:py-14 lg:py-16">
        <div className="section-wrap grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-12">
          <div className="dark-surface relative isolate overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-12">
            <p className="eyebrow text-gold">ABOUT / INDEPENDENT BY DESIGN</p>
            <h1 className="display-heading mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] text-white sm:text-5xl md:text-6xl">Automation should make good work easier.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">RJ Automation is a solo practice built around practical systems, clear decisions, and respect for the people doing the work.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm text-white/80">
                <span className="size-2 rounded-full bg-emerald" />
                {settings.location}
              </span>
              <WhatsAppButton appearance="pill" size="lg" />
            </div>
          </div>
          <FounderCard name={settings.founderName} role={settings.founderRole} note={settings.aboutCopy} priority className="mx-auto w-full max-w-[600px] lg:mr-0" />
        </div>
      </section>
      <section className="bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading eyebrow="A SOLO PRACTICE, BY DESIGN" title="Useful automation, built with the people who will use it." description="One direct working relationship from the first process conversation through to handover." />
            <div className="max-w-3xl space-y-5 text-base leading-8 text-slate-600">
              <p>RJ Automation is an independent practice based in India, working remotely with businesses that want day-to-day operations to run with less friction. I work directly with the people closest to the process, so the solution starts with how the work actually happens.</p>
              <p>Before choosing a tool, I look for the repeated steps, the information that gets lost, and the moments that still need a person. That includes asking what should happen when an API is unavailable, a spreadsheet changes, or an AI assistant is unsure.</p>
              <p>The aim is to make each decision understandable: agree the scope, test realistic scenarios, and leave clear notes so your team can operate and maintain the result.</p>
            </div>
          </div>
          <div className="mt-10 rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:p-8">
            <p className="eyebrow text-violet">A WORKING PRINCIPLE</p>
            <p className="display-heading mt-3 max-w-4xl text-2xl font-semibold leading-snug text-ink sm:text-3xl">The simplest dependable automation is often the most useful: visible, maintainable, and easy for a person to step into.</p>
          </div>
        </div>
      </section>
      <section className="bg-mist py-20 sm:py-24">
        <div className="section-wrap">
          <SectionHeading eyebrow="PRINCIPLES" title="A good build earns trust in the small details." centered />
          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }) => (
              <article key={title} className="surface-card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#e6f5ee] text-emerald-800"><Icon size={22} /></span>
                <h2 className="display-heading mt-5 text-xl font-semibold text-ink">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-emerald-800">AN ILLUSTRATIVE INTERFACE</p>
              <h2 className="display-heading mt-3 text-2xl font-semibold text-ink sm:text-3xl">Design for clarity, not decoration.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">This sample dashboard is an illustration of a possible internal view, not a client project or a promised outcome. A real interface should fit the records and decisions your team actually needs.</p>
            </div>
            <DashboardMockup />
          </div>
        </div>
      </section>
      <section className="bg-ivory py-16">
        <div className="section-wrap flex flex-col justify-between gap-7 rounded-[1.75rem] bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="eyebrow text-emerald-800">A FEW TOOLS IN MY KIT</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{site.tools.join(" · ")}. The tool is the means, not the outcome—I&apos;ll recommend what fits your setup and explain why.</p>
          </div>
          <WhatsAppButton appearance="pill" size="lg" className="shrink-0" />
        </div>
      </section>
    </>
  );
}
