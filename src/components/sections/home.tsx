import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { MotionReveal } from "@/components/motion-reveal";
import { WorkflowVisual } from "@/components/sections/workflow-visual";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ServiceIcon } from "@/components/service-icon";
import { processSteps, serviceList, site } from "@/lib/site";
import type { ProjectRecord } from "@/lib/sample-projects";
import type { PublishedTestimonial } from "@/lib/testimonials";
import { TrackedLink } from "@/components/tracked-link";

const faqs = [
  {
    question: "Do I need to know which tool or AI model to use?",
    answer: "No. Start with the process that is taking too much time. I’ll map the constraints, explain the trade-offs, and recommend the simplest setup that fits your current tools.",
  },
  {
    question: "Will automation replace the software my team already uses?",
    answer: "Usually not. The goal is to connect your existing tools where it makes sense, reduce repeated work, and keep people in control of decisions that need judgement.",
  },
  {
    question: "How do you handle data privacy and access?",
    answer: "We agree on the minimum access needed before building. Credentials are handled carefully, test data is preferred, and any third-party AI or automation service is reviewed with you before real data is shared.",
  },
  {
    question: "Can you maintain an automation after handover?",
    answer: "Yes. Every build includes a walkthrough and practical documentation. If you want continued monitoring or improvements, we can agree a separate support arrangement.",
  },
  {
    question: "What happens if an integration or AI step fails?",
    answer: "A dependable workflow should make failure visible. I add validation, clear error paths, and human review where an incorrect action would matter—rather than letting an automation silently guess.",
  },
];

export function HomeSections({
  projects,
  testimonials,
}: {
  projects: ProjectRecord[];
  testimonials: PublishedTestimonial[];
}) {
  return (
    <>
      <section className="dark-surface relative overflow-hidden">
        <div className="section-wrap grid min-h-[650px] items-center gap-8 pb-16 pt-14 md:min-h-[690px] md:grid-cols-[1.04fr_0.96fr] md:gap-4 md:pb-20 md:pt-12">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/[0.08] px-3.5 py-2 text-xs font-medium text-emerald-100">
              <span className="size-1.5 rounded-full bg-emerald shadow-[0_0_12px_#10b981]" />
              ONE PARTNER. THOUGHTFUL AUTOMATION.
            </div>
            <h1 className="display-heading mt-7 max-w-[720px] text-[2.85rem] font-semibold leading-[1.06] text-white sm:text-5xl md:text-[4.25rem]">
              Less busywork.<br />
              <span className="bg-gradient-to-r from-emerald via-[#83e0bd] to-[#c3a9ff] bg-clip-text text-transparent">More room to grow.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/68 sm:text-lg sm:leading-8">
              I help growing businesses connect their tools, put AI to practical work, and make repetitive operations feel lighter—with systems your team can understand and own.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {site.calUrl ? (
                <TrackedLink href={site.calUrl} external source="hero" className={buttonVariants({ size: "lg" }) + " h-12 shrink-0 gap-2 whitespace-nowrap rounded-full px-6 text-sm"}>
                  Book a free call <ArrowUpRight size={16} />
                </TrackedLink>
              ) : (
                <TrackedLink href="/contact" source="hero" className={buttonVariants({ size: "lg" }) + " h-12 shrink-0 gap-2 whitespace-nowrap rounded-full px-6 text-sm"}>
                  Start a conversation <ArrowUpRight size={16} />
                </TrackedLink>
              )}
              <Link href="/work" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5">
                View my work <ArrowRight size={15} />
              </Link>
              <WhatsAppButton appearance="pill" size="lg" className="shrink-0 whitespace-nowrap" />
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/70">
              <span className="eyebrow mr-1 text-white/70">TOOLS I WORK WITH</span>
              {site.tools.map((tool, i) => <span key={tool} className="inline-flex items-center gap-3">{i > 0 && <span className="size-1 rounded-full bg-white/25" />}{tool}</span>)}
            </div>
          </div>
          <div className="relative -mx-4 mt-2 md:mx-0 md:mt-0">
            <WorkflowVisual />
          </div>
        </div>
        <a href="#services" aria-label="Scroll to services" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-[0.13em] text-white/70 md:flex">
          SCROLL TO EXPLORE <ArrowDown size={13} />
        </a>
      </section>

      <section className="border-b border-ink/5 bg-white">
        <div className="section-wrap grid grid-cols-1 divide-y divide-ink/10 py-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-7">
          {site.stats.map((stat, index) => (
            <div key={stat.label} className={`flex items-baseline gap-3 py-3 sm:justify-center sm:py-0 ${index === 0 ? "sm:justify-start" : ""}`}>
              <span className="font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight text-ink sm:text-[1.65rem]">{stat.value}</span>
              <span className="text-sm text-slate-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="What I can help with" title="Good automation starts with the work—not the tools." description="From a single repetitive task to a connected customer journey, I build practical systems around how your business already operates." />
            <Link href="/services" className="eyebrow inline-flex shrink-0 items-center gap-2 pb-2 text-ink hover:text-emerald-800">Explore all services <ArrowRight size={14} /></Link>
          </div>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceList.map((service, index) => {
              return (
                <MotionReveal key={service.title} delay={Math.min(index * 0.04, 0.2)}>
                  <Link href={`/services/${service.slug}`} className="surface-card group block h-full p-5 sm:p-6">
                    <ServiceIcon icon={service.icon} />
                    <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-[1.02rem] font-bold tracking-tight text-ink">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-slate-600">{service.description}</p>
                    <p className="eyebrow mt-5 text-xs text-slate-600">{service.tools.join(" · ")}</p>
                    <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800">
                      Explore service <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 bg-mist py-20 sm:py-24">
        <div className="section-wrap">
          <SectionHeading eyebrow="A clear path from idea to handover" title="A small, thoughtful process. No black box." description="You work directly with the person designing and building the automation—from the first conversation through to the handover." centered />
          <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            <div className="absolute left-[8%] right-[8%] top-5 hidden h-px bg-gradient-to-r from-emerald/15 via-emerald/50 to-violet/20 lg:block" />
            {processSteps.map((step, index) => (
              <MotionReveal key={step.number} className="relative" delay={Math.min(index * 0.04, 0.16)}>
                <div className="relative z-10 grid size-10 place-items-center rounded-full border border-emerald/25 bg-ivory font-mono text-xs font-medium text-emerald-800 shadow-sm">{step.number}</div>
                <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="OUR WORK / EXAMPLE PROJECTS" title="Examples of the problems I solve." description="These illustrative projects show the kinds of operational problems an automation or internal tool can address. They are samples, not client results." />
            <Link href="/work" className="eyebrow inline-flex shrink-0 items-center gap-2 pb-2 text-ink hover:text-emerald-800">View all work <ArrowRight size={14} /></Link>
          </div>
          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((project, index) => (
              <MotionReveal key={project.id} delay={Math.min(index * 0.05, 0.15)}>
                <ProjectCard project={project} />
              </MotionReveal>
            ))}
          </div>
          {projects.length === 0 && (
            <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-ink/15 p-8 text-center text-slate-600">
              <p>New case studies are on the way. Have a workflow to improve?</p>
              <WhatsAppButton appearance="pill" />
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-wrap grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <div className="rounded-[1.75rem] bg-[#f4f0ff] p-7 sm:p-9">
            <p className="eyebrow text-violet">A working principle</p>
            <p className="display-heading mt-5 text-3xl font-semibold leading-tight text-ink sm:text-4xl">Every workflow should be easy to understand and step into.</p>
            <p className="mt-5 text-sm leading-6 text-slate-600">Clear scope, visible handoffs, and documentation for the people who use the system.</p>
          </div>
          <div className="max-w-xl">
            <p className="eyebrow text-emerald-800">One point of contact</p>
            <h2 className="display-heading mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">Built with care. Handed over with confidence.</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">I start with the actual process, keep decisions visible, and build with the people who will use the workflow.</p>
            <p className="mt-5 text-xs leading-5 text-slate-500">I don’t publish invented testimonials. Client feedback is shared here only with permission.</p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-ink">Meet your automation partner <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-white py-20 sm:py-24">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="CLIENT-APPROVED FEEDBACK"
              title="Shared with permission."
              description="Every testimonial shown here has been approved by the client before publication."
              centered
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <figure key={testimonial.id} className="surface-card flex h-full flex-col p-7">
                  <blockquote className="flex-1 text-base leading-7 text-slate-700">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-ink/8 pt-4 text-sm font-semibold text-ink">
                    {testimonial.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-mist py-20 sm:py-24">
        <div className="section-wrap grid gap-12 md:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionHeading eyebrow="Frequently asked" title="A few useful answers." description="Still unsure whether your process is a fit? Tell me what you’re trying to improve and we can work it out together." />
            <div className="mt-7"><WhatsAppButton appearance="pill" /></div>
          </div>
          <Accordion className="divide-y divide-ink/10" multiple>
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index + 1}`} className="border-0 py-2">
                <AccordionTrigger className="py-4 text-left font-[family-name:var(--font-jakarta)] text-base font-semibold text-ink hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-4 text-sm leading-7 text-slate-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="dark-surface py-16 sm:py-20">
        <div className="section-wrap flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">START WITH A CONVERSATION</p>
            <h2 className="display-heading mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">One frustrating process is a good place to start.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/65">Bring the messy spreadsheet, the repeated follow-up, or the half-connected tools. We’ll find the useful next step.</p>
          </div>
          {site.calUrl ? (
            <TrackedLink href={site.calUrl} external source="final_cta" className={buttonVariants({ size: "lg" }) + " h-12 shrink-0 gap-2 rounded-full px-6"}>Book a free call <ArrowUpRight size={16} /></TrackedLink>
          ) : (
            <TrackedLink href="/contact" source="final_cta" className={buttonVariants({ size: "lg" }) + " h-12 shrink-0 gap-2 rounded-full px-6"}>Start a conversation <ArrowUpRight size={16} /></TrackedLink>
          )}
          <WhatsAppButton appearance="pill" size="lg" className="shrink-0" />
        </div>
      </section>
    </>
  );
}
