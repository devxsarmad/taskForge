export type Priority = "LOW" | "MEDIUM" | "HIGH";
export type TaskStatusFilter = "all" | "active" | "completed";

export type Task = {
  id: string;
  title: string;
  description: string | null;
  priority: Priority;
  dueDate: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TaskFormValues = {
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string;
};

export type TaskFilters = {
  search: string;
  status: TaskStatusFilter;
  priority?: Priority;
};
