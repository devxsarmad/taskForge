import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { taskService } from "../services/taskService";
import type { TaskFilters, TaskFormValues } from "../types/task";

const taskKeys = {
  all: ["tasks"] as const,
  list: (filters: TaskFilters) => [...taskKeys.all, filters] as const
};

export const useTasks = (filters: TaskFilters) =>
  useQuery({
    queryKey: taskKeys.list(filters),
    queryFn: () => taskService.getTasks(filters)
  });

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskService.createTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.all })
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<TaskFormValues> & { completed?: boolean } }) =>
      taskService.updateTask(id, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.all })
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskService.deleteTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.all })
  });
};
