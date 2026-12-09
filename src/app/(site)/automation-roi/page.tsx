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
      <header className="dark-surface py-16 sm:py-20">
        <div className="section-wrap">
          <p className="eyebrow text-gold">AUTOMATION / A CLEARER FIRST STEP</p>
          <h1 className="display-heading mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">Estimate what repetitive work may be taking from your week.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">Use a simple, editable estimate to understand potential hours recovered and first-year labor value before you decide whether to automate.</p>
        </div>
      </header>
      <section className="bg-mist py-12 sm:py-16">
        <RoiCalculator />
      </section>
    </>
  );
}
