type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
  headingLevel?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, description, centered, light, headingLevel = "h2" }: SectionHeadingProps) {
  const Heading = headingLevel;
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${light ? "text-emerald" : "text-emerald-700"}`}>{eyebrow}</p>
      <Heading className={`display-heading mt-4 text-3xl font-semibold leading-[1.12] sm:text-4xl md:text-[3.25rem] ${light ? "text-white" : "text-ink"}`}>{title}</Heading>
      {description && <p className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${light ? "text-white/65" : "text-slate-600"}`}>{description}</p>}
    </div>
  );
}
