import { MetricType } from "../models/goal.js";

export function calculateProgress(
  metric: MetricType,
  target: number | null,
  checkins: { value: number }[]
): number {
  if (checkins.length === 0) return 0;

  if (metric === "boolean") {
    return checkins.some(c => c.value === 1) ? 100 : 0;
  }

  const total = checkins.reduce((sum, c) => sum + (c.value || 0), 0);
  if (!target || target === 0) return 0;

  return Math.min(100, Math.round((total / target) * 100));
}
