import assert from "node:assert/strict";
import test from "node:test";
import { calculateAutomationRoi, clampAutomationRoiInput } from "../src/lib/automation-roi";

test("calculates recovered time, first-year value, ROI, and payback", () => {
  const result = calculateAutomationRoi({
    weeklyRuns: 10,
    minutesPerRun: 6,
    teamSize: 2,
    automatablePercent: 50,
    hourlyCost: 600,
    setupCost: 12000,
    monthlyOperatingCost: 2000,
  });

  assert.equal(result.weeklyHoursRecovered, 1);
  assert.equal(result.monthlyHoursRecovered, 52 / 12);
  assert.equal(result.monthlyLaborValue, 2600);
  assert.equal(result.annualLaborValue, 31200);
  assert.equal(result.firstYearCosts, 36000);
  assert.equal(result.firstYearNetValue, -4800);
  assert.equal(result.firstYearRoiPercent, (-4800 / 36000) * 100);
  assert.equal(result.paybackMonths, 20);
});

test("bounds invalid input values and reports no payback when operating costs exceed savings", () => {
  const result = calculateAutomationRoi({
    weeklyRuns: Number.NaN,
    minutesPerRun: 60,
    teamSize: 1,
    automatablePercent: 150,
    hourlyCost: 500,
    setupCost: 1000,
    monthlyOperatingCost: 1000,
  });

  assert.equal(result.weeklyHoursRecovered, 0);
  assert.equal(result.firstYearRoiPercent, -100);
  assert.equal(result.paybackMonths, null);
});

test("caps the automatable share and leaves ROI undefined when no costs are entered", () => {
  const result = calculateAutomationRoi({
    weeklyRuns: 1,
    minutesPerRun: 60,
    teamSize: 1,
    automatablePercent: 150,
    hourlyCost: 0,
    setupCost: 0,
    monthlyOperatingCost: 0,
  });

  assert.equal(result.weeklyHoursRecovered, 1);
  assert.equal(result.firstYearRoiPercent, null);
});

test("clamps calculator inputs at zero and the configured field maximum", () => {
  assert.equal(clampAutomationRoiInput("weeklyRuns", -1), 0);
  assert.equal(clampAutomationRoiInput("weeklyRuns", 2_000, 1_000), 1_000);
  assert.equal(clampAutomationRoiInput("automatablePercent", 150), 100);
  assert.equal(clampAutomationRoiInput("teamSize", Number.NaN), 0);
});
