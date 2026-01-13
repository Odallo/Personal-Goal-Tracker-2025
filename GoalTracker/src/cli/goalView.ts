import { Command } from "commander";
import { getGoalById } from "../services/goal.query.js";
import { calculateProgress } from "../utils/progress.js";

export function goalViewCommand(program: Command) {
  program
    .command("goal:view <id>")
    .description("View a goal in detail")
    .action((id: string) => {
      const { goal, checkins } = getGoalById(Number(id));

      const progress = calculateProgress(
        goal.metric_type,
        goal.target_value,
        checkins
      );

      console.log(`\n🎯 ${goal.title}`);
      console.log(`Category: ${goal.category}`);
      console.log(`Metric: ${goal.metric_type}`);
      console.log(`Target: ${goal.target_value ?? "N/A"}`);
      console.log(`Status: ${goal.status}`);
      console.log(`Progress: ${progress}%`);
      console.log(`Check-ins: ${checkins.length}\n`);
    });
}
