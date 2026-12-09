import Link from "next/link";
import { ArrowRight } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  contactLabel?: string;
  className?: string;
};

export function EmptyState({
  title,
  description,
  contactLabel = "Talk through a workflow",
  className = "",
}: EmptyStateProps) {
  return (
    <div className={`relative isolate overflow-hidden rounded-3xl border border-ink/8 bg-white px-6 py-10 text-center shadow-[0_16px_45px_rgba(11,16,32,0.06)] sm:px-10 sm:py-12 ${className}`}>
      <div aria-hidden="true" className="absolute -right-14 -top-20 size-48 rounded-full bg-emerald/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 -left-12 size-48 rounded-full bg-violet/10 blur-3xl" />
      <svg viewBox="0 0 220 130" className="relative mx-auto h-28 w-48" fill="none" aria-hidden="true">
        <path d="M24 96H196M45 73C64 73 64 42 85 42S106 73 125 73s19-31 40-31" stroke="#9ba4b8" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" />
        <rect x="18" y="79" width="42" height="34" rx="10" fill="#e8f7f0" stroke="#bce8d4" />
        <rect x="89" y="25" width="42" height="34" rx="10" fill="#f0ebff" stroke="#d7c8ff" />
        <rect x="160" y="25" width="42" height="34" rx="10" fill="#fff5df" stroke="#efdbb3" />
        <circle cx="39" cy="96" r="4" fill="#087c5a" />
        <circle cx="110" cy="42" r="4" fill="#7c3aed" />
        <circle cx="181" cy="42" r="4" fill="#d99b35" />
      </svg>
      <p className="eyebrow relative mt-3 text-emerald-800">A CLEAR PLACE TO START</p>
      <h2 className="display-heading relative mt-3 text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
      <p className="relative mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{description}</p>
      <Link href="/contact" className="relative mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald px-5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-emerald/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2">
        {contactLabel} <ArrowRight size={15} />
      </Link>
    </div>
  );
}
