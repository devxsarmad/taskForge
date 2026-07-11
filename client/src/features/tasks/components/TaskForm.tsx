import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Textarea } from "../../../components/ui/Textarea";
import { taskFormSchema } from "../schemas/taskSchema";
import type { Task, TaskFormValues } from "../types/task";

type TaskFormProps = {
  initialTask?: Task | null;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: TaskFormValues) => void;
};

const toDateInputValue = (date?: string | null) => (date ? date.slice(0, 10) : "");

export const TaskForm = ({ initialTask, isSubmitting, onCancel, onSubmit }: TaskFormProps) => {
  const {
    formState: { errors },
    handleSubmit,
    register
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: initialTask?.title ?? "",
      description: initialTask?.description ?? "",
      priority: initialTask?.priority ?? "MEDIUM",
      dueDate: toDateInputValue(initialTask?.dueDate)
    }
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-slate-700">Title</span>
        <Input error={errors.title?.message} placeholder="Design review checklist" {...register("title")} />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-slate-700">Description</span>
        <Textarea error={errors.description?.message} placeholder="Add helpful context or acceptance criteria" {...register("description")} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Priority</span>
          <select className="focus-ring h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900" {...register("priority")}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Due date</span>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-slate-400" aria-hidden="true" />
            <Input className="pl-10" error={errors.dueDate?.message} type="date" {...register("dueDate")} />
          </div>
        </label>
      </div>
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Button onClick={onCancel} type="button" variant="secondary">
          Cancel
        </Button>
        <Button icon={<Save className="h-4 w-4" />} isLoading={isSubmitting} type="submit">
          {initialTask ? "Save changes" : "Create task"}
        </Button>
      </div>
    </form>
  );
};
