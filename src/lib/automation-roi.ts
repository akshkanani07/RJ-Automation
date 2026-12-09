export type AutomationRoiInputs = {
  weeklyRuns: number;
  minutesPerRun: number;
  teamSize: number;
  automatablePercent: number;
  hourlyCost: number;
  setupCost: number;
  monthlyOperatingCost: number;
};

export type AutomationRoiResult = {
  weeklyHoursRecovered: number;
  monthlyHoursRecovered: number;
  monthlyLaborValue: number;
  annualLaborValue: number;
  firstYearCosts: number;
  firstYearNetValue: number;
  firstYearRoiPercent: number | null;
  paybackMonths: number | null;
};

function bounded(value: number, maximum: number): number {
  return Number.isFinite(value) ? Math.min(Math.max(value, 0), maximum) : 0;
}

export function calculateAutomationRoi(inputs: AutomationRoiInputs): AutomationRoiResult {
  const weeklyRuns = bounded(inputs.weeklyRuns, 100_000);
  const minutesPerRun = bounded(inputs.minutesPerRun, 1_440);
  const teamSize = bounded(inputs.teamSize, 10_000);
  const automatableFraction = bounded(inputs.automatablePercent, 100) / 100;
  const hourlyCost = bounded(inputs.hourlyCost, 10_000_000);
  const setupCost = bounded(inputs.setupCost, 10_000_000_000);
  const monthlyOperatingCost = bounded(inputs.monthlyOperatingCost, 1_000_000_000);

  const weeklyHoursRecovered =
    (weeklyRuns * minutesPerRun * teamSize * automatableFraction) / 60;
  const monthlyHoursRecovered = weeklyHoursRecovered * (52 / 12);
  const monthlyLaborValue = monthlyHoursRecovered * hourlyCost;
  const annualLaborValue = monthlyLaborValue * 12;
  const firstYearCosts = setupCost + monthlyOperatingCost * 12;
  const firstYearNetValue = annualLaborValue - firstYearCosts;
  const firstYearRoiPercent =
    firstYearCosts > 0 ? (firstYearNetValue / firstYearCosts) * 100 : null;
  const monthlyNetValue = monthlyLaborValue - monthlyOperatingCost;
  const paybackMonths =
    monthlyNetValue > 0 ? setupCost / monthlyNetValue : null;

  return {
    weeklyHoursRecovered,
    monthlyHoursRecovered,
    monthlyLaborValue,
    annualLaborValue,
    firstYearCosts,
    firstYearNetValue,
    firstYearRoiPercent,
    paybackMonths,
  };
}
