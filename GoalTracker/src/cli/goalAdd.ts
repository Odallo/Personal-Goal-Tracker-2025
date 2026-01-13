import { Command } from "commander";
import { goalSchema } from "../models/goal.schema.js";
import { addGoal } from "../services/goal.service.js";

export function goalAddCommand(program: Command) {
  program
    .command("goal:add")
    .description("Add a new goal")
    .requiredOption("--title <title>")
    .requiredOption("--category <category>")
    .requiredOption("--metric <type>")
    .requiredOption("--start <date>")
    .requiredOption("--end <date>")
    .option("--target <number>")
    .action((opts) => {
      const metric = opts.metric;
      let target = opts.target ? Number(opts.target) : null;

      if (metric === "boolean") target = 1;
      if (metric === "percentage" && (target === null || target > 100))
        throw new Error("Percentage target must be ≤ 100");

      const parsed = goalSchema.parse({
        title: opts.title,
        category: opts.category,
        metric_type: metric,
        target_value: target,
        start_date: opts.start,
        end_date: opts.end
      });

      addGoal(parsed);
      console.log("🎯 Goal added successfully");
    });
}
