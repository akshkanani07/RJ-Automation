"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteStat } from "@/lib/site-settings-schema";

function StatValue({ value }: { value: string }) {
  const numeric = /^\d+(?:\.\d+)?$/.test(value);
  const numericValue = numeric ? Number(value) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!numeric || !Number.isFinite(numericValue) || hasAnimated.current) return;
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || hasAnimated.current) return;
      hasAnimated.current = true;
      observer.disconnect();
      const start = performance.now();
      const duration = 850;
      const update = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        const current = numericValue * eased;
        setDisplayValue(Number.isInteger(numericValue) ? String(Math.round(current)) : current.toFixed(1));
        if (progress < 1) frame = requestAnimationFrame(update);
        else setDisplayValue(value);
      };
      setDisplayValue("0");
      frame = requestAnimationFrame(update);
    }, { threshold: 0.65 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [numeric, numericValue, value]);

  return <span ref={ref}>{displayValue}</span>;
}

export function StatsStrip({ stats }: { stats: SiteStat[] }) {
  if (stats.length === 0) return null;

  return (
    <section aria-label="A few facts about working together" className="border-b border-ink/5 bg-white">
      <div className="section-wrap grid grid-cols-1 divide-y divide-ink/10 py-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-7">
        {stats.map((stat, index) => (
          <div key={`${stat.value}-${stat.label}`} className={`flex items-baseline gap-3 py-3 sm:justify-center sm:py-0 ${index === 0 ? "sm:justify-start" : ""}`}>
            <span className="font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight text-ink sm:text-[1.65rem]">
              <StatValue value={stat.value} />
            </span>
            <span className="text-sm text-slate-600">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
