import type { Metadata } from "next";
import Image from "next/image";
import { HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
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
      <section className="dark-surface relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="section-wrap grid items-center gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-16">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow text-gold">ABOUT / INDEPENDENT BY DESIGN</p>
            <h1 className="display-heading mt-5 text-4xl font-semibold leading-[1.08] text-white sm:text-5xl md:text-6xl">{site.founderName}</h1>
            <p className="mt-4 text-base font-semibold text-emerald-100 sm:text-lg">Founder · RJ Automation</p>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">{settings.aboutCopy}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm text-white/80">
                <span className="size-2 rounded-full bg-emerald" />
                {site.location}
              </span>
              <WhatsAppButton appearance="pill" size="lg" />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[440px] lg:mr-0">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald/20 via-violet/20 to-gold/15 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl shadow-ink/40">
              <Image
                src="/images/founder.webp"
                alt={`${site.founderName}, founder of RJ Automation`}
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover object-[center_28%]"
                preload
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent px-6 pb-6 pt-20">
                <p className="eyebrow text-emerald-100">YOUR DIRECT POINT OF CONTACT</p>
                <p className="mt-2 font-[family-name:var(--font-jakarta)] text-xl font-semibold text-white">{site.founderName}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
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
