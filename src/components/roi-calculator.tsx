"use client";

import { useMemo, useState } from "react";
import { Clock3, IndianRupee, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { calculateAutomationRoi, clampAutomationRoiInput, type AutomationRoiInputs } from "@/lib/automation-roi";

type InputKey = keyof AutomationRoiInputs;
type InputValues = Record<InputKey, string>;
type CalculatorField = {
  key: InputKey;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
};

const initialValues: InputValues = {
  weeklyRuns: "70",
  minutesPerRun: "8",
  teamSize: "2",
  automatablePercent: "65",
  hourlyCost: "500",
  setupCost: "60000",
  monthlyOperatingCost: "2500",
};

const primaryFields: CalculatorField[] = [
  { key: "weeklyRuns", label: "Runs each week", hint: "Typical times this task is repeated in a week", min: 0, max: 1000, step: 1 },
  { key: "minutesPerRun", label: "Minutes per run", hint: "Typical time spent on one run", min: 0, max: 1440, step: 1 },
  { key: "teamSize", label: "People doing this task", hint: "People who repeat this work", min: 0, max: 1000, step: 1 },
];

const advancedFields: CalculatorField[] = [
  { key: "automatablePercent", label: "Share of time automation could remove (%)", hint: "A cautious estimate, not a guarantee", min: 0, max: 100, step: 1 },
  { key: "hourlyCost", label: "Estimated hourly cost (INR)", hint: "An approximate loaded rate", min: 0, max: 10_000_000, step: 50 },
  { key: "setupCost", label: "One-time setup estimate (INR)", hint: "A working project-budget assumption", min: 0, max: 10_000_000_000, step: 1000 },
  { key: "monthlyOperatingCost", label: "Monthly tools and support (INR)", hint: "Estimated recurring costs", min: 0, max: 1_000_000_000, step: 500 },
];

const exampleScenarios: Array<{ label: string; values: InputValues }> = [
  {
    label: "Example scenario: recurring data updates",
    values: {
      weeklyRuns: "40",
      minutesPerRun: "5",
      teamSize: "2",
      automatablePercent: "60",
      hourlyCost: "500",
      setupCost: "60000",
      monthlyOperatingCost: "2500",
    },
  },
  {
    label: "Example scenario: order status follow-ups",
    values: {
      weeklyRuns: "100",
      minutesPerRun: "3",
      teamSize: "1",
      automatablePercent: "70",
      hourlyCost: "400",
      setupCost: "45000",
      monthlyOperatingCost: "1500",
    },
  },
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function readNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatHours(value: number): string {
  return value.toLocaleString("en-IN", { maximumFractionDigits: 1 });
}

function formatCurrency(value: number): string {
  return currency.format(Math.round(value));
}

function barWidth(value: number, displayMaximum: number): string {
  return `${Math.min(100, Math.max(0, (value / displayMaximum) * 100))}%`;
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
  function setFieldValue(key: InputKey, value: string, maximum: number) {
    const next = value === "" ? "" : String(clampAutomationRoiInput(key, Number(value), maximum));
    setValues((current) => ({ ...current, [key]: next }));
  }

  function renderField(field: CalculatorField, withSlider: boolean) {
    const id = `roi-${field.key}`;
    const numberValue = readNumber(values[field.key]);

    return (
      <div key={field.key} className="space-y-2">
        <label htmlFor={id} className="text-sm font-semibold text-ink">{field.label}</label>
        {withSlider && (
          <input
            type="range"
            min={field.min}
            max={field.max}
            step={field.step}
            value={numberValue}
            aria-label={`${field.label} slider`}
            aria-valuetext={numberValue.toLocaleString("en-IN")}
            onChange={(event) => setFieldValue(field.key, event.currentTarget.value, field.max)}
            className="h-11 w-full cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          />
        )}
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          min={field.min}
          max={field.max}
          step={field.step}
          value={values[field.key]}
          onChange={(event) => setFieldValue(field.key, event.currentTarget.value, field.max)}
          onBlur={() => setValues((current) => ({
            ...current,
            [field.key]: String(clampAutomationRoiInput(field.key, readNumber(current[field.key]), field.max)),
          }))}
          className="h-11 rounded-xl border-ink/12 bg-ivory/50 px-3 text-ink"
        />
        <p className="text-xs leading-5 text-slate-600">{field.hint}</p>
      </div>
    );
  }

  return (
    <div className="section-wrap">
      <div className="grid gap-7 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
        <Card className="rounded-3xl border-ink/8 bg-white p-1 shadow-[0_20px_55px_rgba(11,16,32,0.06)]">
          <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
            <p className="eyebrow text-emerald-800">YOUR WORKFLOW, YOUR INPUTS</p>
            <CardTitle className="display-heading mt-2 text-2xl font-semibold text-ink sm:text-3xl">Describe the repeat work</CardTitle>
            <p className="text-sm leading-6 text-slate-600">Start with a realistic week. Every input is editable.</p>
          </CardHeader>
          <CardContent className="space-y-6 px-6 pb-7 sm:px-8 sm:pb-8">
            <section aria-labelledby="roi-examples-title" className="space-y-3">
              <h3 id="roi-examples-title" className="text-sm font-semibold text-ink">Example scenarios</h3>
              <div className="flex flex-wrap gap-2">
                {exampleScenarios.map((scenario) => (
                  <button
                    key={scenario.label}
                    type="button"
                    onClick={() => setValues(scenario.values)}
                    className="inline-flex min-h-11 items-center rounded-full border border-ink/15 bg-ivory px-4 py-2 text-left text-sm font-medium text-ink hover:border-emerald/50 hover:bg-emerald/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
                  >
                    {scenario.label}
                  </button>
                ))}
              </div>
              <p className="text-xs leading-5 text-slate-600">These are illustrative inputs, not real client data or outcomes.</p>
            </section>

            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              {primaryFields.map((field) => renderField(field, true))}
            </div>

            <details className="rounded-2xl border border-ink/10 bg-ivory/60 p-4">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-ink focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                Advanced assumptions
              </summary>
              <div className="mt-4 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                {advancedFields.map((field) => renderField(field, false))}
              </div>
            </details>

            <p className="text-xs leading-5 text-slate-600">
              Values are examples until you replace them. Calculations run in this browser and are not submitted.
            </p>
          </CardContent>
        </Card>

        <Card className="dark-surface rounded-3xl border-transparent p-1 text-white shadow-[0_22px_60px_rgba(11,16,32,0.18)]">
          <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
            <p className="eyebrow text-gold">ESTIMATE / FIRST PASS</p>
            <CardTitle className="display-heading mt-2 text-2xl font-semibold text-white sm:text-3xl">What the reclaimed time may be worth</CardTitle>
            <p className="text-sm leading-6 text-white/75">A calculation from your assumptions, not a promise or a project quote.</p>
          </CardHeader>
          <CardContent className="space-y-4 px-6 pb-7 sm:px-8 sm:pb-8">
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              Estimate updated: potentially {formatHours(result.monthlyHoursRecovered)} hours recovered each month.
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm text-white/75"><Clock3 size={16} /> Estimated time potentially recovered</div>
              <p className="mt-3 font-[family-name:var(--font-jakarta)] text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {formatHours(result.monthlyHoursRecovered)} <span className="text-xl text-white/70">hours / month</span>
              </p>
              <p className="mt-2 text-sm text-white/70">{formatHours(result.weeklyHoursRecovered)} hours in a typical week</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 text-ink">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600"><IndianRupee size={14} /> Estimated annual labor value</p>
                <p className="mt-3 text-2xl font-semibold">{formatCurrency(result.annualLaborValue)}</p>
                <p className="mt-1 text-xs text-slate-600">Value of potentially recovered time</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/70"><Sparkles size={14} /> Estimated first-year net value</p>
                <p className={`mt-3 text-2xl font-semibold ${result.firstYearNetValue >= 0 ? "text-emerald-200" : "text-amber-100"}`}>{formatCurrency(result.firstYearNetValue)}</p>
                <p className="mt-1 text-xs text-white/70">After setup and recurring costs</p>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5" aria-label="Estimate visual summary">
              <EstimateBar label="Estimated potential hours recovered / month" value={formatHours(result.monthlyHoursRecovered)} width={barWidth(result.monthlyHoursRecovered, 160)} />
              <EstimateBar label="Estimated monthly labor value" value={formatCurrency(result.monthlyLaborValue)} width={barWidth(result.monthlyLaborValue, 100_000)} />
              <EstimateBar label="Estimated setup payback" value={payback} width={barWidth(result.paybackMonths ?? 0, 24)} />
              <p className="text-xs leading-5 text-white/70">Bars use display scales capped at 160 hours, ₹1,00,000, and 24 months respectively.</p>
            </div>

            <div className="flex flex-wrap justify-between gap-3 border-t border-white/15 pt-4 text-sm">
              <span className="text-white/75">Estimated first-year ROI</span>
              <span className="font-semibold text-white">
                {result.firstYearRoiPercent === null
                  ? "Add an estimated cost"
                  : `${result.firstYearRoiPercent.toLocaleString("en-IN", { maximumFractionDigits: 1 })}%`}
              </span>
            </div>
            <p className="border-t border-white/15 pt-4 text-xs leading-5 text-white/70">
              This simple estimate values recovered time at your hourly rate. It excludes quality improvements, errors avoided, implementation timing, and any benefits or costs you did not enter.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-5 rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="eyebrow text-emerald-800">MAKE IT PRACTICAL</p>
          <h2 className="display-heading mt-2 text-2xl font-semibold text-ink">Use the estimate to start a real conversation.</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">The message includes these labelled estimates so we can review the assumptions together.</p>
        </div>
        <WhatsAppButton
          message={{
            type: "estimate",
            estimate: {
              monthlyHours: formatHours(result.monthlyHoursRecovered),
              monthlyLaborValue: formatCurrency(result.monthlyLaborValue),
              payback,
            },
          }}
          appearance="pill"
          size="lg"
          className="shrink-0"
        />
      </div>
    </div>
  );
}

function EstimateBar({ label, value, width }: { label: string; value: string; width: string }) {
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-2 text-sm">
        <span className="text-white/75">{label}</span>
        <span className="font-semibold text-white">{value}</span>
      </div>
      <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
        <div className="h-full rounded-full bg-emerald" style={{ width }} />
      </div>
    </div>
  );
}
