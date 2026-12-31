import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/lib/content/schema";

type EngineeringPanelProps = Pick<Project, "engineering" | "stack">;

export function EngineeringPanel({ engineering, stack }: EngineeringPanelProps) {
  const facts = [
    { label: "Architecture", value: engineering.architecture },
    { label: "Tests", value: engineering.tests },
    { label: "CI", value: engineering.ci },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  return (
    <aside aria-label="Engineering at a glance" className="border border-fg p-5">
      <h2 className="font-mono text-xs tracking-widest text-muted uppercase">Engineering</h2>
      <dl className="mt-4 space-y-4">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-xs font-semibold tracking-wide uppercase">{fact.label}</dt>
            <dd className="mt-1 text-sm text-muted">{fact.value}</dd>
          </div>
        ))}
        {engineering.tooling.length > 0 && (
          <div>
            <dt className="text-xs font-semibold tracking-wide uppercase">Quality tooling</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {engineering.tooling.map((tool) => (
                <Tag key={tool}>{tool}</Tag>
              ))}
            </dd>
          </div>
        )}
        <div>
          <dt className="text-xs font-semibold tracking-wide uppercase">Stack</dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {stack.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
