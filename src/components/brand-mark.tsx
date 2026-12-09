import Link from "next/link";

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
      <svg aria-hidden="true" viewBox="0 0 42 42" className="size-11">
        <rect x="1" y="1" width="40" height="40" rx="13" fill="#10b981" />
        <path d="M12 29V13h8.2c4.2 0 6.7 2.2 6.7 5.7 0 2.7-1.4 4.5-3.8 5.3L29 29h-5.2l-5-7.5h-2.3V29H12Zm4.5-11h3.4c1.7 0 2.5-.7 2.5-2s-.8-2-2.5-2h-3.4v4Z" fill="#0b1020" />
        <circle cx="31.5" cy="12.5" r="3" fill="#e7b65c" />
      </svg>
      <span className="leading-tight">
        <span className={`block font-[family-name:var(--font-jakarta)] text-[0.94rem] font-bold tracking-tight ${dark ? "text-white" : "text-ink"}`}>RJ Automation</span>
        <span className={`block text-xs font-medium tracking-wide ${dark ? "text-white/70" : "text-slate-600"}`}>AI · WORKFLOWS · SOFTWARE</span>
      </span>
    </Link>
  );
}
