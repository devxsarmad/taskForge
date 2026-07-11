import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "../../utils/cn";

export type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

type ToastProps = {
  toast: ToastState;
};

export const Toast = ({ toast }: ToastProps) => {
  if (!toast) {
    return null;
  }

  const Icon = toast.type === "success" ? CheckCircle2 : XCircle;

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium shadow-card",
        toast.type === "success" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
      )}
      role="status"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      {toast.message}
    </div>
  );
};
