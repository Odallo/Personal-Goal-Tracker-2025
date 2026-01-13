import { db } from "../db/index.js";
import { Goal } from "../models/goal.js";

export function addGoal(goal: Goal) {
  const stmt = db.prepare(`
    INSERT INTO goals 
    (title, category, metric_type, target_value, start_date, end_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    goal.title,
    goal.category,
    goal.metric_type,
    goal.target_value,
    goal.start_date,
    goal.end_date
  );
}
