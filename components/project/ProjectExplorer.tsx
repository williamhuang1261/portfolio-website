"use client";

import { useState } from "react";
import { type Category, categories, categoryLabels } from "@/lib/content/categories";
import type { Project } from "@/lib/content/schema";
import { ProjectCard } from "./ProjectCard";

// Filtering happens in the browser so the page stays fully static.
export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Category | null>(null);
  const available = categories.filter((c) => projects.some((p) => p.categories.includes(c)));
  const visible = active ? projects.filter((p) => p.categories.includes(active)) : projects;

  const options: { value: Category | null; label: string }[] = [
    { value: null, label: "All" },
    ...available.map((value) => ({ value, label: categoryLabels[value] })),
  ];

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {options.map((option) => {
          const pressed = option.value === active;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(option.value)}
              className={`border px-3 py-1.5 font-mono text-sm transition-colors ${
                pressed
                  ? "border-fg bg-fg text-bg"
                  : "border-rule text-muted hover:border-fg hover:text-fg"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
