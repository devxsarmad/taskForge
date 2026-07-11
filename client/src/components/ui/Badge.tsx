import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

type BadgeTone = "slate" | "indigo" | "green" | "amber" | "red";

const tones: Record<BadgeTone, string> = {
  slate: "bg-slate-100 text-slate-700",
  indigo: "bg-indigo-50 text-indigo-700",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-rose-50 text-rose-700"
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

export const Badge = ({ children, className, tone = "slate" }: BadgeProps) => (
  <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", tones[tone], className)}>
    {children}
  </span>
);
