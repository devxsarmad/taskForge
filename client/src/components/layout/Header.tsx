import { CheckSquare } from "lucide-react";

export const Header = () => (
  <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
          <CheckSquare className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">TaskForge</p>
          <p className="text-xs text-slate-500">Hiring assessment dashboard</p>
        </div>
      </div>
      <span className="hidden rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 sm:inline-flex">
        Production-style build
      </span>
    </div>
  </header>
);
