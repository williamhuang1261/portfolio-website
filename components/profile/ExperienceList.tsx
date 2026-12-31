import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import type { Experience } from "@/content/profile";
import { formatPeriod } from "@/lib/format";

type ExperienceListProps = {
  items: Experience[];
  /** Compact shows the one-line headline; full shows every highlight and the tools. */
  variant?: "compact" | "full";
  /** Slugs of project pages that exist, so links are only shown when they resolve. */
  projectSlugs?: readonly string[];
};

export function ExperienceList({
  items,
  variant = "full",
  projectSlugs = [],
}: ExperienceListProps) {
  return (
    <ol className="divide-y divide-rule border-y border-rule">
      {items.map((item) => {
        const projectHref =
          item.projectSlug && projectSlugs.includes(item.projectSlug)
            ? `/projects/${item.projectSlug}`
            : undefined;
        return (
          <li key={item.company} className="grid gap-3 py-8 md:grid-cols-[14rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-muted">
              {formatPeriod(item.start, item.end)}
              <br />
              {item.location}
            </p>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">
                {item.company}
                <span className="font-normal text-muted"> · {item.role}</span>
              </h3>
              {variant === "compact" ? (
                <p className="mt-2 text-muted">{item.headline}</p>
              ) : (
                <>
                  <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tools.map((tool) => (
                      <Tag key={tool}>{tool}</Tag>
                    ))}
                  </div>
                </>
              )}
              {(projectHref || item.url) && (
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm font-semibold">
                  {projectHref && (
                    <Link href={projectHref} className="text-accent-text hover:underline">
                      Case study →
                    </Link>
                  )}
                  {item.url && (
                    <a href={item.url} className="text-accent-text hover:underline">
                      {new URL(item.url).hostname} ↗
                    </a>
                  )}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
