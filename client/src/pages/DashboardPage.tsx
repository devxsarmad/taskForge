import { useMemo, useState } from "react";
import { CheckCircle2, Clock3, ListChecks, Plus, TrendingUp } from "lucide-react";
import { AxiosError } from "axios";
import { Header } from "../components/layout/Header";
import { Button } from "../components/ui/Button";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { Modal } from "../components/ui/Modal";
import { EmptyState } from "../components/feedback/EmptyState";
import { LoadingSkeleton } from "../components/feedback/LoadingSkeleton";
import { Toast, type ToastState } from "../components/feedback/Toast";
import { StatCard } from "../features/tasks/components/StatCard";
import { TaskCard } from "../features/tasks/components/TaskCard";
import { TaskFilters } from "../features/tasks/components/TaskFilters";
import { TaskForm } from "../features/tasks/components/TaskForm";
import { useCreateTask, useDeleteTask, useTasks, useUpdateTask } from "../features/tasks/hooks/useTasks";
import type { Task, TaskFilters as TaskFiltersType, TaskFormValues } from "../features/tasks/types/task";
import { WeatherWidget } from "../features/weather/components/WeatherWidget";
import type { ApiErrorResponse } from "../services/apiClient";

const getErrorMessage = (error: unknown) => {
  if (error instanceof AxiosError) {
    return (error.response?.data as ApiErrorResponse | undefined)?.error.message ?? error.message;
  }

  return error instanceof Error ? error.message : "Unexpected error";
};

export const DashboardPage = () => {
  const [filters, setFilters] = useState<TaskFiltersType>({ search: "", status: "all" });
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const tasksQuery = useTasks(filters);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const tasks = useMemo(() => tasksQuery.data ?? [], [tasksQuery.data]);
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { active, completed, completionRate, total };
  }, [tasks]);

  const showToast = (nextToast: ToastState) => {
    setToast(nextToast);
    window.setTimeout(() => setToast(null), 3000);
  };

  const openCreateForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleSubmitTask = (values: TaskFormValues) => {
    if (editingTask) {
      updateTask.mutate(
        { id: editingTask.id, values },
        {
          onError: (error) => showToast({ type: "error", message: getErrorMessage(error) }),
          onSuccess: () => {
            showToast({ type: "success", message: "Task updated" });
            setIsFormOpen(false);
            setEditingTask(null);
          }
        }
      );
      return;
    }

    createTask.mutate(values, {
      onError: (error) => showToast({ type: "error", message: getErrorMessage(error) }),
      onSuccess: () => {
        showToast({ type: "success", message: "Task created" });
        setIsFormOpen(false);
      }
    });
  };

  const handleToggleComplete = (task: Task) => {
    updateTask.mutate(
      { id: task.id, values: { completed: !task.completed } },
      {
        onError: (error) => showToast({ type: "error", message: getErrorMessage(error) }),
        onSuccess: () => showToast({ type: "success", message: task.completed ? "Task marked active" : "Task completed" })
      }
    );
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) {
      return;
    }

    deleteTask.mutate(taskToDelete.id, {
      onError: (error) => showToast({ type: "error", message: getErrorMessage(error) }),
      onSuccess: () => {
        showToast({ type: "success", message: "Task deleted" });
        setTaskToDelete(null);
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-normal text-slate-900">Task dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Plan, prioritize, and ship work from a focused full-stack task manager.
            </p>
          </div>
          <Button icon={<Plus className="h-4 w-4" />} onClick={openCreateForm}>
            Add task
          </Button>
        </div>

        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <StatCard icon={ListChecks} label="Total tasks" tone="bg-slate-100 text-slate-700" value={stats.total} />
          <StatCard icon={Clock3} label="Active tasks" tone="bg-indigo-50 text-indigo-700" value={stats.active} />
          <StatCard icon={CheckCircle2} label="Completed" tone="bg-emerald-50 text-emerald-700" value={stats.completed} />
          <StatCard icon={TrendingUp} label="Completion rate" tone="bg-amber-50 text-amber-700" value={`${stats.completionRate}%`} />
          <WeatherWidget />
        </section>

        <div className="mt-8 space-y-5">
          <TaskFilters
            onPriorityChange={(priority) => setFilters((current) => ({ ...current, priority }))}
            onSearchChange={(search) => setFilters((current) => ({ ...current, search }))}
            onStatusChange={(status) => setFilters((current) => ({ ...current, status }))}
            priority={filters.priority}
            search={filters.search}
            status={filters.status}
          />

          {tasksQuery.isLoading ? <LoadingSkeleton /> : null}
          {tasksQuery.isError ? (
            <div className="rounded-xl border border-rose-100 bg-white p-5 text-sm text-rose-600 shadow-sm">
              {getErrorMessage(tasksQuery.error)}
            </div>
          ) : null}
          {!tasksQuery.isLoading && !tasksQuery.isError && tasks.length === 0 ? (
            <EmptyState
              action={<Button icon={<Plus className="h-4 w-4" />} onClick={openCreateForm}>Add task</Button>}
              description="Create a task or adjust your filters to find what you need."
              title="No tasks found"
            />
          ) : null}
          {!tasksQuery.isLoading && tasks.length > 0 ? (
            <section className="grid gap-3" aria-label="Tasks">
              {tasks.map((task) => (
                <TaskCard
                  isUpdating={updateTask.isPending}
                  key={task.id}
                  onDelete={setTaskToDelete}
                  onEdit={(selectedTask) => {
                    setEditingTask(selectedTask);
                    setIsFormOpen(true);
                  }}
                  onToggleComplete={handleToggleComplete}
                  task={task}
                />
              ))}
            </section>
          ) : null}
        </div>
      </main>

      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        title={editingTask ? "Edit task" : "Add task"}
      >
        <TaskForm
          initialTask={editingTask}
          isSubmitting={createTask.isPending || updateTask.isPending}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingTask(null);
          }}
          onSubmit={handleSubmitTask}
        />
      </Modal>

      <ConfirmDialog
        description={taskToDelete ? `Delete "${taskToDelete.title}"? This action cannot be undone.` : ""}
        isLoading={deleteTask.isPending}
        isOpen={Boolean(taskToDelete)}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete task"
      />
      <Toast toast={toast} />
    </div>
  );
};
