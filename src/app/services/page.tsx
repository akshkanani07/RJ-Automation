import type { Metadata } from "next";
import { Bot, Braces, Database, MessageCircle, Workflow, Zap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { serviceList } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "AI workflow automation, chatbots, messaging integrations, lead routing, data operations, and custom internal tools for businesses in India.",
  pathname: "/services",
});

const icons = [Workflow, Bot, MessageCircle, Zap, Database, Braces, Workflow];
const outcomes = [
  ["Fewer manual handoffs", "Reliable sync between the apps you already use", "Clear alerts when data needs attention"],
  ["Answers grounded in your content", "A clear route to a person when unsure", "Human review for important decisions"],
  ["Timely updates with the right context", "A structured inbox and follow-up trail", "Opt-in and template-aware messaging flows"],
  ["Consistent lead capture across channels", "Useful context before the first call", "Ownership and next-step reminders"],
  ["Validated, repeatable data updates", "Less re-keying between spreadsheets and systems", "Reports that arrive ready to use"],
  ["A cleaner view of customer and operations data", "Fewer mismatches across systems", "API integrations with visible failure paths"],
  ["Purpose-built screens for one clear job", "Role-aware workflows and useful reporting", "Documentation and an owner-friendly handover"],
];

export default function ServicesPage() {
  return (
    <>
      <section className="dark-surface py-20 sm:py-28">
        <div className="section-wrap">
          <p className="eyebrow text-gold">SERVICES / PRACTICAL BY DESIGN</p>
          <h1 className="display-heading mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">Automation should make good work easier—not add another thing to manage.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">I design and build the connections, assistants, and focused tools that take friction out of everyday operations. Scope stays clear, and your team stays in control.</p>
          <div className="mt-8"><WhatsAppButton size="lg" /></div>
        </div>
      </section>
      <section className="bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <SectionHeading eyebrow="WAYS I CAN HELP" title="Start with the bottleneck. Choose the right-sized fix." description="Projects can be a contained workflow or a wider system integration. The first step is understanding the work and the risks—not picking a tool." />
          <div className="mt-12 space-y-5">
            {serviceList.map((service, index) => {
              const Icon = icons[index];
              return (
                <article key={service.title} className="grid gap-6 rounded-3xl border border-ink/8 bg-white p-6 shadow-[0_12px_35px_rgba(11,16,32,0.04)] sm:grid-cols-[0.85fr_1.15fr] sm:p-8 lg:gap-12">
                  <div>
                    <span className="grid size-12 place-items-center rounded-2xl bg-[#e6f5ee] text-emerald-800"><Icon size={22} /></span>
                    <p className="eyebrow mt-6 text-[0.61rem] text-slate-400">SERVICE 0{index + 1}</p>
                    <h2 className="display-heading mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{service.title}</h2>
                    <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">{service.description}</p>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
                    <div>
                      <p className="eyebrow text-emerald-800">WHAT YOU GET</p>
                      <ul className="mt-4 space-y-3">
                        {outcomes[index].map((item) => <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-600"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald" />{item}</li>)}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-mist p-5">
                      <p className="eyebrow text-violet">TOOLS THAT MAY FIT</p>
                      <div className="mt-4 flex flex-wrap gap-2">{service.tools.map((tool) => <span key={tool} className="rounded-full border border-ink/8 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">{tool}</span>)}</div>
                      <p className="mt-4 text-xs leading-5 text-slate-500">The stack is chosen around your current systems, data, and team—not the other way around.</p>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-ink/8 pt-4 sm:col-span-2">
                      <p className="text-sm text-slate-600">Have a question about this service?</p>
                      <WhatsAppButton size="sm" message={{ type: "service", serviceName: service.title }} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-mist py-16">
        <div className="section-wrap flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-emerald-800">NOT SURE WHAT TO ASK FOR?</p>
            <h2 className="display-heading mt-3 text-3xl font-semibold text-ink">Describe the part of the day that gets repeated.</h2>
          </div>
          <WhatsAppButton size="lg" className="shrink-0" />
        </div>
      </section>
    </>
  );
}
