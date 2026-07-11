import { apiClient, type ApiResponse } from "../../../services/apiClient";
import type { Task, TaskFilters, TaskFormValues } from "../types/task";

const buildQueryParams = (filters: TaskFilters) => {
  const params = new URLSearchParams();

  if (filters.search.trim()) {
    params.set("search", filters.search.trim());
  }

  if (filters.status !== "all") {
    params.set("status", filters.status);
  }

  if (filters.priority) {
    params.set("priority", filters.priority);
  }

  return params;
};

const serializeTaskForm = (values: TaskFormValues) => ({
  ...values,
  description: values.description?.trim() || null,
  dueDate: values.dueDate || null
});

export const taskService = {
  async getTasks(filters: TaskFilters) {
    const params = buildQueryParams(filters);
    const response = await apiClient.get<ApiResponse<Task[]>>(`/tasks?${params.toString()}`);
    return response.data.data;
  },

  async createTask(values: TaskFormValues) {
    const response = await apiClient.post<ApiResponse<Task>>("/tasks", serializeTaskForm(values));
    return response.data.data;
  },

  async updateTask(id: string, values: Partial<TaskFormValues> & { completed?: boolean }) {
    const response = await apiClient.patch<ApiResponse<Task>>(`/tasks/${id}`, {
      ...values,
      description: values.description === undefined ? undefined : values.description?.trim() || null,
      dueDate: values.dueDate === undefined ? undefined : values.dueDate || null
    });
    return response.data.data;
  },

  async deleteTask(id: string) {
    await apiClient.delete<ApiResponse<{ id: string }>>(`/tasks/${id}`);
  }
};
