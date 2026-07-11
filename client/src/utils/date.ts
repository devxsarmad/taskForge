import { format, isBefore, isToday, parseISO, startOfDay } from "date-fns";

export const formatDate = (value?: string | null) => {
  if (!value) {
    return "No due date";
  }

  return format(parseISO(value), "MMM d, yyyy");
};

export const isOverdue = (value?: string | null, completed = false) => {
  if (!value || completed) {
    return false;
  }

  const dueDate = startOfDay(parseISO(value));
  const today = startOfDay(new Date());

  return isBefore(dueDate, today) && !isToday(dueDate);
};
