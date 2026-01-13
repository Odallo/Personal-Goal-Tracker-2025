import { db } from "../db/index.js";
import { Goal } from "../models/goal.js";

export function getAllGoals(): Goal[] {
  return db.prepare(`
    SELECT id, title, category, metric_type, target_value, status
    FROM goals
    ORDER BY created_at DESC
  `).all() as Goal[];
}

export function getGoalById(id: number): { goal: Goal; checkins: { value: number }[] } {
  const goal = db.prepare(`
    SELECT * FROM goals WHERE id = ?
  `).get(id) as Goal;

  if (!goal) throw new Error("Goal not found");

  const checkins = db.prepare(`
    SELECT value FROM checkins WHERE goal_id = ?
  `).all(id) as { value: number }[];

  return { goal, checkins };
}
