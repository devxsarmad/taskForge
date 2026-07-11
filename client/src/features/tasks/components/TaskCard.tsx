import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { cn } from "../../../utils/cn";
import { formatDate, isOverdue } from "../../../utils/date";
import type { Task } from "../types/task";

type TaskCardProps = {
  task: Task;
  isUpdating: boolean;
  onDelete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
};

const priorityTone = {
  LOW: "slate",
  MEDIUM: "amber",
  HIGH: "red"
} as const;

export const TaskCard = ({ isUpdating, onDelete, onEdit, onToggleComplete, task }: TaskCardProps) => {
  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <article
      className={cn(
        "rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card",
        task.completed ? "border-emerald-100 bg-emerald-50/40" : overdue ? "border-rose-200" : "border-slate-100"
      )}
    >
      <div className="flex gap-4">
        <button
          aria-label={task.completed ? "Mark task incomplete" : "Mark task complete"}
          className={cn(
            "focus-ring mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition",
            task.completed ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white text-transparent hover:border-indigo-600"
          )}
          disabled={isUpdating}
          onClick={() => onToggleComplete(task)}
          type="button"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className={cn("break-words text-base font-semibold text-slate-900", task.completed && "text-slate-500 line-through")}>
                {task.title}
              </h3>
              {task.description ? <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{task.description}</p> : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button aria-label={`Edit ${task.title}`} className="h-9 w-9 px-0" icon={<Pencil className="h-4 w-4" />} onClick={() => onEdit(task)} variant="ghost" />
              <Button aria-label={`Delete ${task.title}`} className="h-9 w-9 px-0 text-rose-600 hover:bg-rose-50" icon={<Trash2 className="h-4 w-4" />} onClick={() => onDelete(task)} variant="ghost" />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge tone={priorityTone[task.priority]}>{task.priority.toLowerCase()}</Badge>
            <Badge tone={task.completed ? "green" : "indigo"}>{task.completed ? "completed" : "active"}</Badge>
            <span className={cn("inline-flex items-center gap-1.5 text-xs font-semibold", overdue ? "text-rose-600" : "text-slate-500")}>
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {overdue ? `Overdue: ${formatDate(task.dueDate)}` : formatDate(task.dueDate)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
