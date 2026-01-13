import { z } from "zod";

export const goalSchema = z.object({
  title: z.string().min(3, "Title too short"),
  category: z.string().min(2, "Category required"),
  metric_type: z.enum(["number", "boolean", "percentage"]),
  target_value: z.number().nullable(),
  start_date: z.string(),
  end_date: z.string()
});
