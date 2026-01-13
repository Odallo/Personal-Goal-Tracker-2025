import { Command } from "commander";
import { getAllGoals } from "../services/goal.query.js";

export function goalListCommand(program: Command) {
  program
    .command("goal:list")
    .description("List all goals")
    .action(() => {
      const goals = getAllGoals();

      if (goals.length === 0) {
        console.log("No goals found.");
        return;
      }

      goals.forEach(g => {
        console.log(
          `#${g.id} | ${g.title} | ${g.category} | ${g.metric_type} | status: ${g.status}`
        );
      });
    });
}
