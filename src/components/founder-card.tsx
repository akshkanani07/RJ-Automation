import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";

type FounderCardProps = {
  name: string;
  role: string;
  note: string;
  priority?: boolean;
  className?: string;
};

function getFounderPortrait() {
  const imageDirectory = path.join(process.cwd(), "public", "images");
  if (existsSync(path.join(imageDirectory, "founder.jpg"))) return "/images/founder.jpg";
  if (existsSync(path.join(imageDirectory, "founder.webp"))) return "/images/founder.webp";
  return null;
}

function FounderMonogram() {
  return (
    <div role="img" aria-label="JR founder monogram" className="relative grid size-full place-items-center overflow-hidden bg-[linear-gradient(145deg,#111a3a,#17274a_50%,#26365b)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgb(16_185_129/25%),transparent_48%),radial-gradient(ellipse_at_85%_85%,rgb(124_58_237/24%),transparent_50%)]" />
      <svg viewBox="0 0 320 400" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
        <path d="M32 82H288M32 318H288M68 40V360M252 40V360" stroke="white" strokeOpacity=".08" />
        <circle cx="160" cy="200" r="95" stroke="#10B981" strokeOpacity=".32" />
        <circle cx="160" cy="200" r="116" stroke="#7C3AED" strokeOpacity=".24" />
      </svg>
      <span className="relative font-[family-name:var(--font-jakarta)] text-7xl font-semibold tracking-[-0.09em] text-white">JR</span>
    </div>
  );
}

export function FounderCard({
  name,
  role,
  note,
  priority = false,
  className = "",
}: FounderCardProps) {
  const portrait = getFounderPortrait();

  return (
    <article className={`min-w-0 rounded-3xl bg-gradient-to-br from-emerald/65 via-violet/50 to-gold/55 p-px shadow-[0_24px_70px_rgba(11,16,32,0.2)] ${className}`}>
      <div className="grid min-w-0 overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#101832] sm:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
        <div className="relative aspect-[4/5] min-h-[260px] min-w-0 overflow-hidden bg-ink sm:aspect-auto sm:min-h-full">
          {portrait ? (
            <Image
              src={portrait}
              alt="Mr. Jeet Rabadiya, founder of RJ Automation"
              width={960}
              height={1200}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 42vw, 360px"
              className="size-full object-cover object-top"
              preload={priority}
            />
          ) : (
            <FounderMonogram />
          )}
          {portrait && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />}
        </div>
        <div className="flex min-w-0 flex-col justify-center p-6 text-white sm:p-8 lg:p-9">
          <p className="eyebrow text-emerald-200">YOUR DIRECT POINT OF CONTACT</p>
          <h2 className="display-heading mt-4 break-words text-2xl font-semibold leading-tight sm:text-3xl">{name}</h2>
          <p className="mt-2 text-sm font-medium text-gold">{role}</p>
          <div className="my-6 h-px w-14 bg-gradient-to-r from-emerald to-violet" />
          <p className="text-sm leading-7 text-white/75">{note}</p>
        </div>
      </div>
    </article>
  );
}
