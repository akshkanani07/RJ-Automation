import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ServiceIcon } from "@/components/service-icon";
import { WorkflowCanvasMockup } from "@/components/product-mockups";
import { ToolsMarquee } from "@/components/tools-marquee";
import { StatsStrip } from "@/components/stats-strip";
import { FounderCard } from "@/components/founder-card";
import { EmptyState } from "@/components/empty-state";
import { processSteps, serviceList, site } from "@/lib/site";
import type { ProjectRecord } from "@/lib/sample-projects";
import type { PublishedTestimonial } from "@/lib/testimonials";
import { TrackedLink } from "@/components/tracked-link";
import type { PublicSiteSettings } from "@/lib/site-settings-defaults";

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
  settings,
}: {
  projects: ProjectRecord[];
  testimonials: PublishedTestimonial[];
  settings: PublicSiteSettings;
}) {
  return (
    <>
      <section className="dark-surface relative overflow-hidden">
        <div className="section-wrap grid grid-cols-1 min-h-[650px] items-center gap-8 pb-16 pt-14 md:min-h-[690px] md:grid-cols-[1.04fr_0.96fr] md:gap-4 md:pb-20 md:pt-12">
          <div className="relative z-10 min-w-0 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/[0.08] px-3.5 py-2 text-xs font-medium text-emerald-100">
              <span className="size-1.5 rounded-full bg-emerald shadow-[0_0_12px_#10b981]" />
              ONE PARTNER. THOUGHTFUL AUTOMATION.
            </div>
            <h1 className="display-heading mt-7 max-w-[720px] text-[2.25rem] font-semibold leading-[1.06] text-white sm:text-5xl md:text-[4.25rem]">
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
            <div className="mt-10 border-t border-white/10 pt-5">
              <p className="eyebrow mb-3 text-white/70">TOOLS &amp; PLATFORMS</p>
              <ToolsMarquee tools={site.tools} />
            </div>
          </div>
          <div className="relative -mx-4 mt-2 min-w-0 md:mx-0 md:mt-0">
            <WorkflowCanvasMockup />
          </div>
        </div>
        <a href="#services" aria-label="Scroll to services" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-[0.13em] text-white/70 md:flex">
          SCROLL TO EXPLORE <ArrowDown size={13} />
        </a>
      </section>

      <StatsStrip stats={settings.stats} />

      <section id="services" className="scroll-mt-24 bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="What I can help with" title="Good automation starts with the work—not the tools." description="From a single repetitive task to a connected customer journey, I build practical systems around how your business already operates." />
            <Link href="/services" className="eyebrow inline-flex shrink-0 items-center gap-2 pb-2 text-ink hover:text-emerald-800">Explore all services <ArrowRight size={14} /></Link>
          </div>
          <div className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {serviceList.map((service, index) => {
              const featured = index < 2;
              const fillsTabletRow = index === serviceList.length - 1;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`surface-card group flex h-full flex-col p-5 transition-transform sm:p-6 ${
                    featured ? "sm:col-span-1 lg:col-span-3" : fillsTabletRow ? "sm:col-span-2 lg:col-span-2" : "sm:col-span-1 lg:col-span-2"
                  } ${featured ? "bg-[linear-gradient(145deg,#fff,#f1f8f4_55%,#f6f2ff)]" : ""}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <ServiceIcon icon={service.icon} />
                    {featured && <span className="eyebrow rounded-full bg-white/80 px-3 py-2 text-xs text-emerald-800">FEATURED SERVICE</span>}
                  </div>
                  <h3 className="display-heading mt-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">{service.title}</h3>
                  <p className="mt-2.5 line-clamp-1 text-sm leading-6 text-slate-600">{service.description}</p>
                  <p className="eyebrow mt-5 text-xs text-slate-600">{service.tools.join(" · ")}</p>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-sm font-semibold text-emerald-800">
                    Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 bg-mist py-20 sm:py-24">
        <div className="section-wrap">
          <SectionHeading eyebrow="A clear path from idea to handover" title="A small, thoughtful process. No black box." description="You work directly with the person designing and building the automation—from the first conversation through to the handover." centered />
          <div className="relative mt-14 grid gap-8 lg:grid-cols-5 lg:gap-5">
            <div aria-hidden="true" className="absolute bottom-7 left-5 top-5 w-px bg-gradient-to-b from-emerald/25 via-emerald/60 to-violet/35 lg:bottom-auto lg:left-5 lg:right-5 lg:top-5 lg:h-px lg:w-auto lg:bg-gradient-to-r" />
            {processSteps.map((step) => (
              <article key={step.number} className="relative min-w-0 pl-14 lg:pl-0 lg:pt-14">
                <div className="absolute left-0 top-0 z-10 grid size-10 place-items-center rounded-full border border-emerald/30 bg-ivory font-mono text-xs font-medium text-emerald-800 shadow-sm lg:left-0 lg:top-0">
                  {step.number}
                </div>
                <p className="eyebrow text-xs text-emerald-800">OUTCOME</p>
                <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </article>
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
            {projects.slice(0, 4).map((project) => (
              <div key={project.id}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
          {projects.length === 0 && (
            <EmptyState
              className="mt-10"
              title="No featured examples are selected right now."
              description="I can still help you map a repetitive process and decide whether automation is a sensible fit."
            />
          )}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-wrap grid items-center gap-9 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="eyebrow text-emerald-800">HOW I WORK</p>
            <h2 className="display-heading mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">Clear choices. Useful systems. A handover you can own.</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">I work directly with the people closest to a process, explain the trade-offs, and keep human review where it matters. There is one direct point of contact throughout.</p>
            <Link href="/about" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-ink">Meet your automation partner <ArrowRight size={15} /></Link>
          </div>
          <FounderCard name={settings.founderName} role={settings.founderRole} note={settings.aboutCopy} />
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
          </div>
          <div>
            <Accordion className="divide-y divide-ink/10" multiple>
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index + 1}`} className="border-0 py-2">
                  <AccordionTrigger className="py-4 text-left font-[family-name:var(--font-jakarta)] text-base font-semibold text-ink hover:no-underline">{faq.question}</AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-4 text-sm leading-7 text-slate-600">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="surface-card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="eyebrow text-violet">STILL UNSURE?</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Share the process you have in mind and I’ll help you consider a practical next step.</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <WhatsAppButton appearance="pill" />
                {site.calUrl ? (
                  <TrackedLink href={site.calUrl} external source="home_faq" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-semibold text-ink transition-colors hover:bg-mist">
                    Book a call <ArrowUpRight size={14} />
                  </TrackedLink>
                ) : (
                  <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-semibold text-ink transition-colors hover:bg-mist">
                    Start a conversation <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </div>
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
