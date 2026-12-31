import { ButtonLink } from "@/components/ui/ButtonLink";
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
          <ButtonLink href={href} variant={i === 0 ? "primary" : "secondary"}>
            {label} ↗
          </ButtonLink>
        </li>
      ))}
    </ul>
  );
}
