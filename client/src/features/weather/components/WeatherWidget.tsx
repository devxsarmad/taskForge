import { CloudSun } from "lucide-react";
import { useWeather } from "../hooks/useWeather";

export const WeatherWidget = () => {
  const { data, error, isError, isLoading } = useWeather();

  return (
    <aside className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Weather</p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">{data?.city ?? "Loading city"}</h2>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <CloudSun className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      {isLoading ? (
        <div className="mt-5 animate-pulse space-y-3">
          <div className="h-8 w-24 rounded bg-slate-100" />
          <div className="h-4 w-32 rounded bg-slate-100" />
        </div>
      ) : null}
      {isError ? <p className="mt-5 text-sm leading-6 text-rose-600">{error instanceof Error ? error.message : "Unable to load weather"}</p> : null}
      {data ? (
        <div className="mt-5">
          <p className="text-3xl font-bold text-slate-900">
            {Math.round(data.temperature)}
            {data.unit}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-500">{data.condition}</p>
        </div>
      ) : null}
    </aside>
  );
};
