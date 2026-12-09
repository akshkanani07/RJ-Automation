"use client";

import { useMemo, useState } from "react";
import { Clock3, IndianRupee, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { calculateAutomationRoi, type AutomationRoiInputs } from "@/lib/automation-roi";
import { WhatsAppButton } from "@/components/whatsapp-button";

type InputKey = keyof AutomationRoiInputs;
type InputValues = Record<InputKey, string>;

const initialValues: InputValues = {
  weeklyRuns: "70",
  minutesPerRun: "8",
  teamSize: "2",
  automatablePercent: "65",
  hourlyCost: "500",
  setupCost: "60000",
  monthlyOperatingCost: "2500",
};

const fields: Array<{
  key: InputKey;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
}> = [
  { key: "weeklyRuns", label: "Runs per person each week", hint: "Use a typical weekly frequency", min: 0, max: 100000, step: 1 },
  { key: "minutesPerRun", label: "Minutes per run", hint: "Typical time for one run", min: 0, max: 1440, step: 1 },
  { key: "teamSize", label: "People doing this task", hint: "How many people repeat it", min: 0, max: 10000, step: 1 },
  { key: "automatablePercent", label: "Time automation could remove (%)", hint: "Use a cautious estimate", min: 0, max: 100, step: 1 },
  { key: "hourlyCost", label: "Estimated hourly cost (INR)", hint: "Use an approximate loaded rate", min: 0, max: 10000000, step: 50 },
  { key: "setupCost", label: "One-time setup estimate (INR)", hint: "Your working project budget", min: 0, max: 10000000000, step: 1000 },
  { key: "monthlyOperatingCost", label: "Monthly tools and support (INR)", hint: "Estimated recurring costs", min: 0, max: 1000000000, step: 500 },
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function readNumber(value: string): number {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatHours(value: number): string {
  return value.toLocaleString("en-IN", { maximumFractionDigits: 1 });
}

function formatCurrency(value: number): string {
  return currency.format(Math.round(value));
}

export function RoiCalculator() {
  const [values, setValues] = useState<InputValues>(initialValues);
  const result = useMemo(
    () =>
      calculateAutomationRoi({
        weeklyRuns: readNumber(values.weeklyRuns),
        minutesPerRun: readNumber(values.minutesPerRun),
        teamSize: readNumber(values.teamSize),
        automatablePercent: readNumber(values.automatablePercent),
        hourlyCost: readNumber(values.hourlyCost),
        setupCost: readNumber(values.setupCost),
        monthlyOperatingCost: readNumber(values.monthlyOperatingCost),
      }),
    [values],
  );
  const payback =
    result.paybackMonths === null
      ? "Not reached from labor value alone"
      : result.paybackMonths === 0
        ? "Immediate"
        : `${result.paybackMonths.toLocaleString("en-IN", { maximumFractionDigits: 1 })} months`;

  return (
    <div className="section-wrap">
      <div className="grid gap-7 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
        <Card className="rounded-3xl border-ink/8 bg-white p-1 shadow-[0_20px_55px_rgba(11,16,32,0.06)]">
          <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
            <p className="eyebrow text-emerald-800">YOUR WORKFLOW, YOUR INPUTS</p>
            <CardTitle className="display-heading mt-2 text-2xl font-semibold text-ink sm:text-3xl">Describe the repeat work</CardTitle>
            <p className="text-sm leading-6 text-slate-600">Start with a realistic week. You can change every example value below.</p>
          </CardHeader>
          <CardContent className="grid gap-x-5 gap-y-5 px-6 pb-7 sm:grid-cols-2 sm:px-8 sm:pb-8">
            {fields.map((field) => {
              const id = `roi-${field.key}`;
              return (
                <div key={field.key} className="space-y-2">
                  <label htmlFor={id} className="text-sm font-semibold text-ink">{field.label}</label>
                  <Input
                    id={id}
                    type="number"
                    inputMode="decimal"
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    value={values[field.key]}
                    onChange={(event) => {
                      const nextValue = event.currentTarget.value;
                      setValues((current) => ({ ...current, [field.key]: nextValue }));
                    }}
                    className="h-11 rounded-xl border-ink/12 bg-ivory/50 px-3 text-ink"
                  />
                  <p className="text-xs leading-5 text-slate-500">{field.hint}</p>
                </div>
              );
            })}
            <p className="text-xs leading-5 text-slate-500 sm:col-span-2">
              Pre-filled values are only an example. Replace them with your own estimates; calculations happen in this browser and are not submitted.
            </p>
          </CardContent>
        </Card>

        <Card className="dark-surface rounded-3xl border-transparent p-1 text-white shadow-[0_22px_60px_rgba(11,16,32,0.18)]">
          <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
            <p className="eyebrow text-gold">A FIRST-PASS ESTIMATE</p>
            <CardTitle className="display-heading mt-2 text-2xl font-semibold text-white sm:text-3xl">What the reclaimed time may be worth</CardTitle>
            <p className="text-sm leading-6 text-white/60">Based on the assumptions you entered—not a promise or a project quote.</p>
          </CardHeader>
          <CardContent className="space-y-4 px-6 pb-7 sm:px-8 sm:pb-8">
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              Estimate: {formatHours(result.monthlyHoursRecovered)} hours potentially recovered each month; first-year ROI {result.firstYearRoiPercent === null ? "not available until a cost is entered" : `${result.firstYearRoiPercent.toLocaleString("en-IN", { maximumFractionDigits: 1 })} percent`}.
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm text-white/65"><Clock3 size={16} /> Potential time recovered</div>
              <p className="mt-3 font-[family-name:var(--font-jakarta)] text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {formatHours(result.monthlyHoursRecovered)} <span className="text-xl text-white/60">hours / month</span>
              </p>
              <p className="mt-2 text-sm text-white/55">{formatHours(result.weeklyHoursRecovered)} hours in a typical week</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 text-ink">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"><IndianRupee size={14} /> Annual labor value</p>
                <p className="mt-3 text-2xl font-semibold">{formatCurrency(result.annualLaborValue)}</p>
                <p className="mt-1 text-xs text-slate-500">Value of time recovered</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/55"><Sparkles size={14} /> First-year net value</p>
                <p className={`mt-3 text-2xl font-semibold ${result.firstYearNetValue >= 0 ? "text-emerald-300" : "text-amber-200"}`}>{formatCurrency(result.firstYearNetValue)}</p>
                <p className="mt-1 text-xs text-white/50">After setup and recurring costs</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-4 text-sm">
              <span className="text-white/60">Estimated first-year ROI</span>
              <span className="font-semibold text-white">
                {result.firstYearRoiPercent === null
                  ? "Add an estimated cost"
                  : `${result.firstYearRoiPercent.toLocaleString("en-IN", { maximumFractionDigits: 1 })}%`}
              </span>
            </div>
            <div className="flex flex-wrap justify-between gap-3 text-sm">
              <span className="text-white/60">Estimated setup payback</span>
              <span className="text-right font-semibold text-white">{payback}</span>
            </div>
            <p className="border-t border-white/10 pt-4 text-xs leading-5 text-white/50">
              This simple estimate values recovered time at your hourly rate. It excludes quality improvements, errors avoided, implementation timing, and any benefits or costs you did not enter.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-5 rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="eyebrow text-emerald-800">MAKE IT PRACTICAL</p>
          <h2 className="display-heading mt-2 text-2xl font-semibold text-ink">Use the estimate to start a real conversation.</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">We can check the workflow, assumptions, and a right-sized next step together.</p>
        </div>
        <WhatsAppButton appearance="pill" size="lg" className="shrink-0" />
      </div>
    </div>
  );
}
