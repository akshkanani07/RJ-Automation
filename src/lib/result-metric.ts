export type ParsedResultMetric = {
  metric: string;
  label: string;
};

const leadingMetricPattern = /^\s*((?:[₹$€£]\s*)?[+-]?\d[\d,]*(?:\.\d+)?(?:\s?(?:%|x|×|k|m|b|hours?|hrs?|minutes?|mins?|days?|weeks?|months?|years?|lakh|crore))?)(?:\s+|$)(.*)$/i;

export function parseLeadingResultMetric(headline: string): ParsedResultMetric | null {
  const match = leadingMetricPattern.exec(headline);
  if (!match) return null;

  return {
    metric: match[1].trim(),
    label: match[2].trim().replace(/^[:–—-]\s*/, ""),
  };
}
