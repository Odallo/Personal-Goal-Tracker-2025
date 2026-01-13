import { db } from "../db/index.js";
import { MetricType } from "../models/goal.js";

function monthKey(date: string) {
  const d = new Date(date);
  return `${d.getFullYear()}-${d.getMonth() + 1}`;
}

export function addCheckIn(
  goalId: number,
  value: number,
  note: string | undefined,
  date: string
) {
  const goal = db.prepare(
    `SELECT metric_type FROM goals WHERE id = ?`
  ).get(goalId) as { metric_type: MetricType } | undefined;

  if (!goal) throw new Error("Goal not found");

  const now = new Date();
  const checkDate = new Date(date);
  if (checkDate > now) {
    throw new Error("Future check-ins are not allowed");
  }

  const existing = db.prepare(`
    SELECT checkin_date FROM checkins WHERE goal_id = ?
  `).all(goalId) as { checkin_date: string }[];

  const currentMonth = monthKey(date);
  const alreadyExists = existing.some(
    (c) => monthKey(c.checkin_date) === currentMonth
  );

  if (alreadyExists) {
    throw new Error("Check-in already exists for this month");
  }

  // Metric enforcement
  if (goal.metric_type === "boolean" && ![0, 1].includes(value)) {
    throw new Error("Boolean goals accept only 0 or 1");
  }

  if (goal.metric_type === "percentage" && (value < 0 || value > 100)) {
    throw new Error("Percentage must be between 0 and 100");
  }

  db.prepare(`
    INSERT INTO checkins (goal_id, value, note, checkin_date)
    VALUES (?, ?, ?, ?)
  `).run(goalId, value, note ?? null, date);
}
