import type { Project } from "@/lib/content/schema";

const desktopColumns = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"];

export function MetricStrip({ metrics }: { metrics: Project["metrics"] }) {
  if (metrics.length === 0) return null;
  return (
    <dl
      className={`grid grid-cols-2 gap-px border border-fg bg-fg ${desktopColumns[metrics.length]}`}
    >
      {metrics.map((metric, i) => (
        <div
          key={metric.label}
          // An odd last metric fills its row on two columns.
          className={`flex flex-col-reverse gap-2 bg-bg p-4 sm:p-5 ${
            i === metrics.length - 1 && i % 2 === 0 ? "col-span-2 lg:col-span-1" : ""
          }`}
        >
          <dt className="text-sm text-muted">{metric.label}</dt>
          <dd className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
