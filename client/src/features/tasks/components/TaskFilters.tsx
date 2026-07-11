import { Search } from "lucide-react";
import { Input } from "../../../components/ui/Input";
import { cn } from "../../../utils/cn";
import type { Priority, TaskStatusFilter } from "../types/task";

const statusOptions: Array<{ label: string; value: TaskStatusFilter }> = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" }
];

type TaskFiltersProps = {
  search: string;
  status: TaskStatusFilter;
  priority?: Priority;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: TaskStatusFilter) => void;
  onPriorityChange: (value?: Priority) => void;
};

export const TaskFilters = ({
  onPriorityChange,
  onSearchChange,
  onStatusChange,
  priority,
  search,
  status
}: TaskFiltersProps) => (
  <section className="grid gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm lg:grid-cols-[1fr_auto_auto]">
    <label className="relative block">
      <span className="sr-only">Search tasks</span>
      <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-slate-400" aria-hidden="true" />
      <Input className="pl-10" onChange={(event) => onSearchChange(event.target.value)} placeholder="Search by title" value={search} />
    </label>
    <div className="flex rounded-lg bg-slate-100 p-1" aria-label="Filter by status">
      {statusOptions.map((option) => (
        <button
          className={cn(
            "focus-ring min-h-9 rounded-md px-3 text-sm font-semibold transition",
            status === option.value ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
          )}
          key={option.value}
          onClick={() => onStatusChange(option.value)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
    <label>
      <span className="sr-only">Filter by priority</span>
      <select
        className="focus-ring h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 lg:w-40"
        onChange={(event) => onPriorityChange(event.target.value ? (event.target.value as Priority) : undefined)}
        value={priority ?? ""}
      >
        <option value="">All priority</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>
    </label>
  </section>
);
