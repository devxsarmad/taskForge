import { z } from "zod";

export const prioritySchema = z.enum(["LOW", "MEDIUM", "HIGH"]);
export const statusSchema = z.enum(["all", "active", "completed"]);

export const taskIdParamsSchema = z.object({
  id: z.string().uuid("Task id must be a valid UUID")
});

export const getTasksQuerySchema = z.object({
  search: z.string().trim().optional(),
  status: statusSchema.optional(),
  priority: prioritySchema.optional()
});

const dateField = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((value) => (value ? new Date(value) : null))
  .refine((value) => value === null || !Number.isNaN(value.getTime()), {
    message: "dueDate must be a valid date"
  });

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(160, "Title is too long"),
  description: z.string().trim().max(1200, "Description is too long").optional().nullable(),
  priority: prioritySchema.default("MEDIUM"),
  dueDate: dateField,
  completed: z.boolean().optional()
});

export const updateTaskSchema = createTaskSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  "At least one field must be provided"
);

export type GetTasksQuery = z.infer<typeof getTasksQuerySchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
