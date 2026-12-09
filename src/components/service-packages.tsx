import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { SitePackage } from "@/lib/site-settings-schema";
import { SectionHeading } from "@/components/section-heading";

export function ServicePackages({ packages }: { packages: SitePackage[] }) {
  if (packages.length === 0) return null;

  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="WAYS TO WORK TOGETHER"
          title="A clear starting point for the conversation."
          description="These starting ranges are for orientation. The final scope and quote are agreed after we discuss your process."
          centered
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <article key={item.name} className={`relative flex h-full flex-col rounded-3xl border bg-white p-6 shadow-[0_12px_35px_rgba(11,16,32,0.05)] sm:p-7 ${item.isPopular ? "border-emerald/45 ring-1 ring-emerald/15" : "border-ink/8"}`}>
              {item.isPopular && <span className="eyebrow absolute right-5 top-5 rounded-full bg-emerald/10 px-3 py-2 text-xs text-emerald-900">MOST CHOSEN</span>}
              <h3 className="display-heading pr-24 text-xl font-semibold text-ink">{item.name}</h3>
              <p className="mt-4 text-2xl font-semibold tracking-tight text-emerald-900">{item.priceRange}</p>
              <p className="mt-2 text-xs leading-5 text-slate-600">Starting range; final quote after discussion.</p>
              <p className="mt-5 text-sm leading-6 text-slate-600">{item.description}</p>
              {item.features.length > 0 && (
                <ul className="mt-6 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm leading-6 text-slate-600">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-800" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/contact" className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-sm font-semibold text-emerald-900 hover:text-ink">
                Discuss this option <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
