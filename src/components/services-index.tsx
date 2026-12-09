"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ServiceAnchor = { slug: string; title: string };

export function ServicesIndex({ services }: { services: ServiceAnchor[] }) {
  const [activeSlug, setActiveSlug] = useState(services[0]?.slug ?? "");

  useEffect(() => {
    const sections = services
      .map(({ slug }) => document.getElementById(slug))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSlug(visibleSections[0].target.id);
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [services]);

  return (
    <nav aria-label="Services" className="sticky top-[4.5rem] z-20 -mx-4 overflow-x-auto bg-ivory/95 px-4 py-2 backdrop-blur lg:top-24 lg:mx-0 lg:overflow-visible lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <ul className="flex w-max min-w-full gap-2 lg:block lg:w-auto lg:min-w-0 lg:space-y-2">
        {services.map((service) => {
          const active = activeSlug === service.slug;
          return (
            <li key={service.slug} className="shrink-0">
              <Link
                href={`#${service.slug}`}
                aria-current={active ? "location" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors lg:w-full lg:rounded-xl ${
                  active
                    ? "border-emerald/30 bg-emerald/10 text-emerald-900"
                    : "border-ink/10 bg-white text-slate-600 hover:border-emerald/30 hover:text-ink lg:bg-transparent"
                }`}
              >
                {service.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
