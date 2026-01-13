export type MetricType = "number" | "boolean" | "percentage";

export interface Goal {
  id?: number;
  title: string;
  category: string;
  metric_type: MetricType;
  target_value: number | null;
  start_date: string;
  end_date: string;
  status?: "active" | "completed" | "failed";
}
