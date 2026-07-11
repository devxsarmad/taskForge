export const LoadingSkeleton = () => (
  <div className="space-y-3" aria-label="Loading tasks">
    {Array.from({ length: 4 }).map((_, index) => (
      <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm" key={index}>
        <div className="flex animate-pulse gap-4">
          <div className="h-6 w-6 rounded-full bg-slate-100" />
          <div className="flex-1 space-y-3">
            <div className="h-4 w-2/3 rounded bg-slate-100" />
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-3 w-1/3 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    ))}
  </div>
);
