import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock3 } from "lucide-react";
import { notFound } from "next/navigation";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ServiceIcon } from "@/components/service-icon";
import { ServiceMockup } from "@/components/product-mockups";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceList, site } from "@/lib/site";
import { TrackedLink } from "@/components/tracked-link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type RouteParams = { params: Promise<{ slug: string }> };

function findService(slug: string) {
  return serviceList.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return serviceList.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) {
    return pageMetadata({
      title: "Service not found",
      description: "This service is not available.",
      pathname: `/services/${encodeURIComponent(slug)}`,
      noIndex: true,
    });
  }
  return pageMetadata({
    title: service.title,
    description: service.description,
    pathname: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: RouteParams) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/services/${service.slug}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.detail,
    url: `${site.url}/services/${service.slug}`,
    areaServed: { "@type": "Country", name: site.areaServed },
    provider: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
  };
  const miniProcess = [
    "Map the current steps, systems, and edge cases.",
    "Agree scope, tool fit, access, and human review points.",
    "Build, test with realistic scenarios, and hand over practical notes.",
  ];
  const serviceFaqs = [
    {
      question: `Do I need to choose tools before ${service.title}?`,
      answer: "No. We can start with the process and your existing systems, then discuss which tools fit the constraints.",
    },
    {
      question: "How are edge cases handled?",
      answer: "We identify exceptions and important decisions during discovery, then agree validation, visible failure paths, and human review where appropriate.",
    },
    {
      question: "What happens after the build?",
      answer: "The handover includes a walkthrough and practical documentation. Any ongoing support or maintenance is agreed separately.",
    },
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="dark-surface py-16 sm:py-20">
        <div className="section-wrap">
          <Link href="/services" className="inline-flex min-h-11 items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
            <ArrowLeft size={15} /> All services
          </Link>
          <div className="mt-8 grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div><ServiceIcon icon={service.icon} /></div>
              <p className="eyebrow mt-7 text-gold">SERVICES / PRACTICAL BY DESIGN</p>
              <h1 className="display-heading mt-4 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">{service.title}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-white/65">{service.detail}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <WhatsAppButton appearance="pill" size="lg" message={{ type: "service", serviceName: service.title }} />
                <span className="inline-flex items-center gap-2 text-sm text-white/65"><Clock3 size={15} /> Scope and timing shaped around your process</span>
              </div>
            </div>
            <ServiceMockup slug={service.slug} />
          </div>
        </div>
      </header>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="section-wrap grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:p-9">
            <p className="eyebrow text-emerald-800">WHAT YOU CAN EXPECT</p>
            <h2 className="display-heading mt-3 text-2xl font-semibold text-ink sm:text-3xl">A useful outcome, with the working parts made clear.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">{service.detail}</p>
            <ul className="mt-7 space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald/12 text-emerald-800"><Check size={13} /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <div className="rounded-3xl bg-mist p-6 sm:p-8">
              <p className="eyebrow text-violet">TYPICAL OUTCOMES</p>
              <ul className="mt-5 space-y-4">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:p-8">
              <p className="eyebrow text-emerald-800">TOOLS THAT MAY FIT</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">The final stack depends on your current systems, data, and team—not the other way around.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.tools.map((tool) => <span key={tool} className="rounded-full border border-ink/8 bg-ivory px-3 py-1.5 text-xs font-medium text-slate-600">{tool}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="section-wrap grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:p-8">
            <p className="eyebrow text-violet">WHO THIS IS FOR</p>
            <h2 className="display-heading mt-3 text-2xl font-semibold text-ink">A good fit when the process is ready to be understood.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{service.whoFor}</p>
            <h3 className="eyebrow mt-8 text-emerald-800">A SIMPLE FIRST PATH</h3>
            <ol className="mt-4 space-y-3">
              {miniProcess.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-6 text-slate-600">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald/10 font-mono text-xs font-medium text-emerald-900">0{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl border border-ink/8 bg-ivory p-6 sm:p-8">
            <p className="eyebrow text-emerald-800">A FEW PRACTICAL ANSWERS</p>
            <Accordion className="mt-3 divide-y divide-ink/10" multiple>
              {serviceFaqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`service-faq-${index + 1}`} className="border-0 py-2">
                  <AccordionTrigger className="py-4 text-left text-sm font-semibold text-ink hover:no-underline">{faq.question}</AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-7 text-slate-600">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="dark-surface py-14 sm:py-18">
        <div className="section-wrap flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">START WITH THE PROCESS</p>
            <h2 className="display-heading mt-3 text-3xl font-semibold text-white sm:text-4xl">Let’s see if this is the right-sized fix.</h2>
            <p className="mt-3 text-sm leading-6 text-white/60">Share what is repetitive today and what a better outcome would look like. You’ll talk directly with the person building it.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <WhatsAppButton appearance="pill" size="lg" message={{ type: "service", serviceName: service.title }} />
            {site.calUrl ? (
              <TrackedLink href={site.calUrl} external source="service_detail" className={buttonVariants({ variant: "outline", size: "lg" }) + " h-12 shrink-0 gap-2 whitespace-nowrap rounded-full border-white/25 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white"}>
                Book a call <ArrowRight size={15} />
              </TrackedLink>
            ) : (
              <TrackedLink href="/contact" source="service_detail" className={buttonVariants({ variant: "outline", size: "lg" }) + " h-12 shrink-0 gap-2 whitespace-nowrap rounded-full border-white/25 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white"}>
                Start a conversation <ArrowRight size={15} />
              </TrackedLink>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
