import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import type { Category } from "./categories";
import { type Project, projectFrontmatterSchema, tiers } from "./schema";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Parses and validates one project file. Throws with the slug and every invalid field. */
export function parseProject(slug: string, source: string): Project {
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(`Invalid project slug "${slug}": use lowercase words joined by hyphens`);
  }
  const result = projectFrontmatterSchema.safeParse(matter(source).data);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in ${slug}.mdx:\n${z.prettifyError(result.error)}`);
  }
  return { ...result.data, slug };
}

/** Flagship first, then featured, then secondary; `order` sorts within a tier. */
export function sortProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort(
    (a, b) => tiers.indexOf(a.tier) - tiers.indexOf(b.tier) || a.order - b.order,
  );
}

export function filterByCategory(projects: readonly Project[], category: Category | null) {
  return category ? projects.filter((p) => p.categories.includes(category)) : [...projects];
}

export function getProjectSlugs(): string[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length));
}

export function getAllProjects(): Project[] {
  return sortProjects(
    getProjectSlugs().map((slug) =>
      parseProject(slug, fs.readFileSync(path.join(PROJECTS_DIR, `${slug}.mdx`), "utf8")),
    ),
  );
}

export function getProject(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
