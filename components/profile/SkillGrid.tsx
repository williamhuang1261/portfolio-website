import type { SkillGroup } from "@/content/profile";

export function SkillGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px border border-fg bg-fg lg:grid-cols-5">
      {groups.map((group, i) => (
        <div
          key={group.name}
          // An odd last group fills its row on two columns, so no empty cell shows through.
          className={`bg-bg p-5 ${i === groups.length - 1 && i % 2 === 0 ? "col-span-2 lg:col-span-1" : ""}`}
        >
          <dt className="font-mono text-xs tracking-widest text-accent-text uppercase">
            {group.name}
          </dt>
          <dd className="mt-3">
            <ul className="space-y-1 font-medium">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
