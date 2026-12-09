import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({ title, eyebrow, intro, sections }: { title: string; eyebrow: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="dark-surface py-16 sm:py-20">
        <div className="section-wrap">
          <p className="eyebrow text-gold">{eyebrow}</p>
          <h1 className="display-heading mt-5 text-4xl font-semibold text-white sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/65">{intro}</p>
          <p className="eyebrow mt-6 text-[0.6rem] text-white/45">LAST UPDATED: DECEMBER 9, 2026</p>
        </div>
      </section>
      <div className="section-wrap grid min-w-0 gap-10 py-12 sm:py-16 lg:grid-cols-[230px_1fr] lg:gap-16">
        <aside className="min-w-0 self-start lg:sticky lg:top-24">
          <p className="eyebrow text-emerald-800">ON THIS PAGE</p>
          <nav aria-label={`${title} table of contents`} className="mt-4 flex max-w-full gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {sections.map((section) => <a key={section.id} href={`#${section.id}`} className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-2.5 py-2 text-xs text-slate-600 transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald lg:text-sm">{section.title}</a>)}
          </nav>
        </aside>
        <article className="min-w-0 max-w-3xl">
          <p className="mb-9 text-sm leading-7 text-slate-600">These terms are written for a small, independent automation and software practice. They are intended as a clear starting point; any signed proposal or service agreement for a project takes precedence where it expressly differs.</p>
          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-ink/8 pb-9 last:border-0">
                <h2 className="display-heading text-2xl font-semibold text-ink">{section.title}</h2>
                <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600">{section.body}</div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
