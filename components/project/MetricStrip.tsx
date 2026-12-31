import type { Project } from "@/lib/content/schema";

export function MetricStrip({ metrics }: { metrics: Project["metrics"] }) {
  if (metrics.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 gap-px border border-fg bg-fg lg:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col-reverse gap-2 bg-bg p-5">
          <dt className="text-sm text-muted">{metric.label}</dt>
          <dd className="font-mono text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
