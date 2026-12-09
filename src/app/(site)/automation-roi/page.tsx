import type { Metadata } from "next";
import { RoiCalculator } from "@/components/roi-calculator";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Automation ROI Calculator",
  description: "Estimate the time and labor value a repetitive workflow may recover, using your own assumptions and costs.",
  pathname: "/automation-roi",
});

export default function AutomationRoiPage() {
  return (
    <>
      <header className="bg-ivory py-12 sm:py-16">
        <div className="section-wrap grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-emerald-800">AUTOMATION / A CLEARER FIRST STEP</p>
            <h1 className="display-heading mt-5 max-w-4xl text-4xl font-semibold leading-tight text-ink sm:text-5xl md:text-6xl">Estimate what repetitive work may be taking from your week.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Use a simple, editable estimate to understand potential hours recovered and first-year labor value before you decide whether to automate.</p>
          </div>
          <div className="dark-surface rounded-[2rem] p-7 sm:p-9">
            <p className="eyebrow text-gold">YOUR ASSUMPTIONS</p>
            <p className="mt-3 text-sm leading-6 text-white/70">This is an estimate, not a forecast. Use your own inputs and adjust them to reflect the workflow you have in mind.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {["How often the task runs", "Time spent per run", "Your chosen hourly cost"].map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 font-mono text-xs text-emerald">{`0${index + 1}`}</span>
                  <span className="text-sm text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>
      <section className="bg-mist py-12 sm:py-16">
        <RoiCalculator />
      </section>
    </>
  );
}
