import type { Project } from "@/lib/content/schema";

const linkLabels = { demo: "Live demo", repo: "Source code", docs: "Write-ups" } as const;

export function ProjectLinks({ links }: { links: Project["links"] }) {
  const entries = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).flatMap((key) => {
    const href = links[key];
    return href ? [{ key, href, label: linkLabels[key] }] : [];
  });
  if (entries.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-3">
      {entries.map(({ key, href, label }, i) => (
        <li key={key}>
          <a
            href={href}
            className={
              i === 0
                ? "inline-block bg-accent px-5 py-3 font-semibold text-accent-ink transition-opacity hover:opacity-85"
                : "inline-block border border-fg px-5 py-3 font-semibold transition-colors hover:bg-fg hover:text-bg"
            }
          >
            {label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
