import { z } from "zod";

export const taskFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(160, "Keep the title under 160 characters"),
  description: z.string().trim().max(1200, "Keep the description under 1200 characters").optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  dueDate: z.string().optional()
});
