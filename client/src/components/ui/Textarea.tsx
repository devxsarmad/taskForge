import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, error, ...props }, ref) => (
  <div className="space-y-1">
    <textarea
      ref={ref}
      className={cn(
        "focus-ring min-h-28 w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition",
        error && "border-rose-300",
        className
      )}
      aria-invalid={Boolean(error)}
      {...props}
    />
    {error ? <p className="text-sm text-rose-600">{error}</p> : null}
  </div>
));

Textarea.displayName = "Textarea";
