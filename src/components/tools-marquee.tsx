type ToolsMarqueeProps = {
  tools: readonly string[];
  className?: string;
};

export function ToolsMarquee({ tools, className = "" }: ToolsMarqueeProps) {
  if (tools.length === 0) return null;

  return (
    <div role="group" aria-label="Tools and platforms" tabIndex={0} className={`tools-marquee focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${className}`}>
      <ul className="sr-only">
        {tools.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
      <div aria-hidden="true" className="overflow-hidden">
        <div className="tools-marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-3 pr-3">
              {tools.map((tool) => (
                <span key={tool} className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border border-white/15 bg-white/[0.05] px-4 text-xs font-medium text-white/75">
                  {tool}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
