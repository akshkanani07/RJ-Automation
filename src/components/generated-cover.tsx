import { getGeneratedCoverDesign } from "@/lib/generated-cover";

type GeneratedCoverProps = {
  slug: string;
  isSample: boolean;
  className?: string;
};

export function GeneratedCover({ slug, isSample, className = "" }: GeneratedCoverProps) {
  const design = getGeneratedCoverDesign(slug);

  return (
    <div aria-hidden="true" className={`relative isolate overflow-hidden ${className}`} style={{ backgroundColor: design.background }}>
      <div className="absolute -left-[15%] -top-[45%] size-[85%] rounded-full opacity-50 blur-3xl" style={{ backgroundColor: design.secondary }} />
      <div className="absolute -bottom-[55%] -right-[10%] size-[90%] rounded-full opacity-40 blur-3xl" style={{ backgroundColor: design.primary }} />
      <svg viewBox="0 0 540 400" className="absolute inset-0 size-full" fill="none">
        <defs>
          <linearGradient id={design.id} x1="72" y1="124" x2="468" y2="274" gradientUnits="userSpaceOnUse">
            <stop stopColor={design.primary} />
            <stop offset=".55" stopColor={design.secondary} />
            <stop offset="1" stopColor={design.highlight} />
          </linearGradient>
        </defs>
        <path d={design.path} stroke={`url(#${design.id})`} strokeWidth="3" strokeDasharray="9 10" strokeLinecap="round" />
        {[{ x: 72, y: 124 }, { x: 270, y: 198 }, { x: 468, y: 274 }].map(({ x, y }, index) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="23" fill={design.surface} fillOpacity=".9" />
            <circle cx={x} cy={y} r="23" stroke={index === 1 ? design.secondary : design.primary} strokeOpacity=".22" />
            <circle cx={x} cy={y} r="7" fill={index === 1 ? design.secondary : design.primary} />
          </g>
        ))}
        <rect x="178" y="62" width="184" height="276" rx="26" fill={design.surface} fillOpacity=".72" stroke="white" strokeOpacity=".9" />
        <rect x="200" y="90" width="80" height="9" rx="4.5" fill={design.primary} fillOpacity=".8" />
        <rect x="200" y="116" width="140" height="7" rx="3.5" fill={design.primary} fillOpacity=".15" />
        <rect x="200" y="139" width="112" height="7" rx="3.5" fill={design.primary} fillOpacity=".12" />
        <rect x="200" y="180" width="140" height="54" rx="14" fill={design.background} />
        <circle cx="221" cy="207" r="8" fill={design.secondary} fillOpacity=".7" />
        <rect x="240" y="199" width="78" height="7" rx="3.5" fill={design.primary} fillOpacity=".5" />
        <rect x="240" y="213" width="54" height="5" rx="2.5" fill={design.primary} fillOpacity=".22" />
        <rect x="200" y="250" width="140" height="54" rx="14" fill={design.background} />
        <circle cx="221" cy="277" r="8" fill={design.highlight} fillOpacity=".85" />
        <rect x="240" y="269" width="78" height="7" rx="3.5" fill={design.primary} fillOpacity=".5" />
        <rect x="240" y="283" width="54" height="5" rx="2.5" fill={design.primary} fillOpacity=".22" />
      </svg>
      {isSample && (
        <span className="absolute left-3 top-3 rounded-full border border-white/75 bg-white/90 px-3 py-1.5 text-xs font-semibold tracking-wide text-ink shadow-sm">
          Sample cover
        </span>
      )}
    </div>
  );
}
