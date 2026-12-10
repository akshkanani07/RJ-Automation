import assert from "node:assert/strict";
import test from "node:test";
import { parseLeadingResultMetric } from "../src/lib/result-metric";

test("parses numeric, percent, multiplier, and currency metrics only at the start", () => {
  assert.deepEqual(parseLeadingResultMetric("12 fewer manual steps"), {
    metric: "12",
    label: "fewer manual steps",
  });
  assert.deepEqual(parseLeadingResultMetric("75% less time spent on repeat updates"), {
    metric: "75%",
    label: "less time spent on repeat updates",
  });
  assert.deepEqual(parseLeadingResultMetric("2.5x more records per hour"), {
    metric: "2.5x",
    label: "more records per hour",
  });
  assert.deepEqual(parseLeadingResultMetric("₹ 1,25,000 estimated annual value"), {
    metric: "₹ 1,25,000",
    label: "estimated annual value",
  });
});

test("does not extract metrics buried in a sentence and supports a metric-only headline", () => {
  assert.equal(parseLeadingResultMetric("Saved 12 hours each month"), null);
  assert.deepEqual(parseLeadingResultMetric("3×"), { metric: "3×", label: "" });
  assert.equal(parseLeadingResultMetric("A clearer handoff"), null);
  assert.equal(parseLeadingResultMetric(""), null);
});
