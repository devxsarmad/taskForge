import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, error, ...props }, ref) => (
  <div className="space-y-1">
    <input
      ref={ref}
      className={cn(
        "focus-ring h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition",
        error && "border-rose-300",
        className
      )}
      aria-invalid={Boolean(error)}
      {...props}
    />
    {error ? <p className="text-sm text-rose-600">{error}</p> : null}
  </div>
));

Input.displayName = "Input";
