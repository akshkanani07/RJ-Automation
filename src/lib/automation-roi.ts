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

const inputMaximums: Record<keyof AutomationRoiInputs, number> = {
  weeklyRuns: 100_000,
  minutesPerRun: 1_440,
  teamSize: 10_000,
  automatablePercent: 100,
  hourlyCost: 10_000_000,
  setupCost: 10_000_000_000,
  monthlyOperatingCost: 1_000_000_000,
};

export function clampAutomationRoiInput(
  key: keyof AutomationRoiInputs,
  value: number,
  maximum = inputMaximums[key],
): number {
  return Number.isFinite(value)
    ? Math.min(Math.max(value, 0), inputMaximums[key], maximum)
    : 0;
}

export function calculateAutomationRoi(inputs: AutomationRoiInputs): AutomationRoiResult {
  const weeklyRuns = clampAutomationRoiInput("weeklyRuns", inputs.weeklyRuns);
  const minutesPerRun = clampAutomationRoiInput("minutesPerRun", inputs.minutesPerRun);
  const teamSize = clampAutomationRoiInput("teamSize", inputs.teamSize);
  const automatableFraction = clampAutomationRoiInput("automatablePercent", inputs.automatablePercent) / 100;
  const hourlyCost = clampAutomationRoiInput("hourlyCost", inputs.hourlyCost);
  const setupCost = clampAutomationRoiInput("setupCost", inputs.setupCost);
  const monthlyOperatingCost = clampAutomationRoiInput("monthlyOperatingCost", inputs.monthlyOperatingCost);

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
