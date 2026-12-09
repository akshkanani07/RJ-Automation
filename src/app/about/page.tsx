import type { Metadata } from "next";
import { Check, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Meet the independent automation partner behind RJ Automation: practical systems, careful collaboration, and clear handovers.",
  pathname: "/about",
});

const principles = [
  { icon: Lightbulb, title: "Make the useful thing simple", description: "I look for the smallest dependable improvement before proposing a bigger system." },
  { icon: HeartHandshake, title: "Build with the people who use it", description: "The best workflow is one your team understands, trusts, and can shape as the business changes." },
  { icon: ShieldCheck, title: "Keep people in control", description: "AI can draft, sort, and surface context. Important decisions still have a visible human checkpoint." },
];

export default function AboutPage() {
  return (
    <>
      <section className="dark-surface py-20 sm:py-28">
        <div className="section-wrap grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-center">
          <div>
            <p className="eyebrow text-gold">ABOUT / THE PERSON BEHIND THE WORK</p>
            <h1 className="display-heading mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">Automation should feel like a thoughtful teammate.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">I started RJ Automation to help teams spend less time moving information between tools and more time doing the work that matters. You work directly with me—no hand-offs, no mystery process.</p>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-7 sm:p-9">
            <div className="absolute -right-10 -top-14 size-48 rounded-full bg-violet/20 blur-3xl" />
            <p className="eyebrow relative text-emerald">HOW I LIKE TO WORK</p>
            <ul className="relative mt-6 space-y-5">
              {["Start with your real process, not a demo", "Keep scope, trade-offs, and ownership clear", "Test with edge cases before it goes live", "Leave behind a system your team can own"].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-white/75"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald/15 text-emerald"><Check size={12} /></span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-ivory py-20 sm:py-24">
        <div className="section-wrap grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="A SOLO PRACTICE, BY DESIGN" title="Small enough to stay personal. Experienced enough to think end to end." />
          <div className="max-w-2xl space-y-5 text-base leading-8 text-slate-600">
            <p>RJ Automation is an independent practice based in India, working remotely with teams who want their day-to-day operations to run with less friction. I bring product thinking, integration work, and a healthy respect for the details that make a workflow reliable.</p>
            <p>That means asking what happens when an API is unavailable, when a spreadsheet column changes, or when an AI assistant is unsure. The visible happy path matters—but the recovery path matters just as much.</p>
            <p>My role is to make the technology feel understandable: explain the choices, build around the people doing the work, and document the parts you’ll need after handover.</p>
            <p className="rounded-2xl border-l-2 border-gold bg-white p-5 text-sm leading-7 text-ink">The simplest automation is often the best one: it solves a real problem, is easy to monitor, and leaves room for a person to step in.</p>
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
          <WhatsAppButton size="lg" className="shrink-0" />
        </div>
      </section>
    </>
  );
}
