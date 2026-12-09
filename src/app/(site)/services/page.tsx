import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { serviceList } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";
import { ServiceIcon } from "@/components/service-icon";
import { getPublicSiteSettings } from "@/lib/site-settings";
import { ServicesIndex } from "@/components/services-index";
import { ServicePackages } from "@/components/service-packages";
import { WorkflowCanvasMockup } from "@/components/product-mockups";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "AI workflow automation, chatbots, messaging integrations, lead routing, data operations, and custom internal tools for businesses in India.",
  pathname: "/services",
});

const howToChoose = [
  { title: "Start with repetition", description: "Notice the task that comes up often and takes manual attention." },
  { title: "Keep judgement visible", description: "Identify approvals, exceptions, and decisions that need a person." },
  { title: "Use what already fits", description: "Check current tools and access before introducing anything new." },
  { title: "Scope a small first step", description: "Agree one testable part of the process before expanding it." },
];

export default async function ServicesPage() {
  const settings = await getPublicSiteSettings();
  return (
    <>
      <section className="bg-ivory py-14 sm:py-20">
        <div className="section-wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow text-emerald-800">SERVICES / PRACTICAL BY DESIGN</p>
            <h1 className="display-heading mt-5 max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl md:text-6xl">Automation should make good work easier—not add another thing to manage.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">I design and build the connections, assistants, and focused tools that take friction out of everyday operations. Scope stays clear, and your team stays in control.</p>
            <div className="mt-8"><WhatsAppButton appearance="pill" size="lg" /></div>
          </div>
          <div className="dark-surface relative isolate overflow-hidden rounded-[2rem] p-4 shadow-[0_24px_70px_rgba(11,16,32,0.2)] sm:p-6">
            <p className="eyebrow relative z-10 px-2 pt-2 text-gold">A PROCESS, MADE VISIBLE</p>
            <p className="relative z-10 max-w-md px-2 pt-2 text-sm leading-6 text-white/70">A workflow should make its steps, handoffs, and human review points easy to see.</p>
            <div className="relative -mx-4 mt-4 sm:mx-0"><WorkflowCanvasMockup /></div>
          </div>
        </div>
      </section>
      <section className="bg-mist py-12 sm:py-16">
        <div className="section-wrap">
          <SectionHeading eyebrow="HOW TO CHOOSE" title="Start with the work, then choose the tool." description="A useful first step is small, observable, and shaped around how people already do the work." />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {howToChoose.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-ink/8 bg-white p-5">
                <p className="eyebrow text-violet">0{index + 1}</p>
                <h2 className="display-heading mt-3 text-lg font-semibold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <SectionHeading eyebrow="WAYS I CAN HELP" title="Start with the bottleneck. Choose the right-sized fix." description="Projects can be a contained workflow or a wider system integration. The first step is understanding the work and the risks—not picking a tool." />
          <div className="mt-12 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
            <ServicesIndex services={serviceList.map(({ slug, title }) => ({ slug, title }))} />
            <div className="space-y-5">
              {serviceList.map((service, index) => (
                  <article id={service.slug} key={service.slug} className="scroll-mt-24 grid gap-6 rounded-3xl border border-ink/8 bg-white p-6 shadow-[0_12px_35px_rgba(11,16,32,0.04)] sm:grid-cols-[0.85fr_1.15fr] sm:p-8 lg:gap-12">
                    <div>
                      <ServiceIcon icon={service.icon} />
                      <p className="eyebrow mt-6 text-slate-600">SERVICE 0{index + 1}</p>
                      <h2 className="display-heading mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{service.title}</h2>
                      <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">{service.description}</p>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
                      <div>
                        <p className="eyebrow text-emerald-800">WHAT YOU GET</p>
                        <ul className="mt-4 space-y-3">
                          {service.outcomes.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-600"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald" />{item}</li>)}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-mist p-5">
                        <p className="eyebrow text-violet">TOOLS THAT MAY FIT</p>
                        <div className="mt-4 flex flex-wrap gap-2">{service.tools.map((tool) => <span key={tool} className="rounded-full border border-ink/8 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">{tool}</span>)}</div>
                        <p className="mt-4 text-xs leading-5 text-slate-600">The stack is chosen around your current systems, data, and team—not the other way around.</p>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t border-ink/8 pt-4 sm:col-span-2">
                        <Link href={`/services/${service.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-ink">
                          Explore this service <ArrowRight size={15} />
                        </Link>
                        <WhatsAppButton size="sm" message={{ type: "service", serviceName: service.title }} />
                      </div>
                    </div>
                  </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ServicePackages packages={settings.packages} />
      <section className="bg-mist py-16">
        <div className="section-wrap flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-emerald-800">GET A QUICK BASELINE</p>
            <h2 className="display-heading mt-3 text-3xl font-semibold text-ink">See what the repeat work may be costing.</h2>
            <Link href="/automation-roi" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald px-5 text-sm font-semibold text-ink transition-colors hover:bg-emerald/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2">
              Estimate your ROI <ArrowRight size={15} />
            </Link>
          </div>
          <WhatsAppButton appearance="pill" size="lg" className="shrink-0" />
        </div>
      </section>
    </>
  );
}
