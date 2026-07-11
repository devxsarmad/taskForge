import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  icon: LucideIcon;
  label: string;
  value: string | number;
  tone: string;
};

export const StatCard = ({ icon: Icon, label, tone, value }: StatCardProps) => (
  <article className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-card">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
      </div>
      <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${tone}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
    </div>
  </article>
);
