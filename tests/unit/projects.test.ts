import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  filterByCategory,
  getAllProjects,
  parseProject,
  sortProjects,
} from "@/lib/content/projects";
import type { Project } from "@/lib/content/schema";

const validSource = `---
title: Example
tagline: An example project.
tier: featured
order: 2
date: 2026-12
categories: [backend]
stack: [Go]
engineering:
  architecture: Layered
---

Body.
`;

function project(overrides: Partial<Project>): Project {
  return { ...parseProject("example", validSource), ...overrides };
}

describe("parseProject", () => {
  it("parses valid frontmatter and fills defaults", () => {
    const parsed = parseProject("example", validSource);
    expect(parsed).toMatchObject({ slug: "example", title: "Example", status: "live" });
    expect(parsed.metrics).toEqual([]);
    expect(parsed.engineering.tooling).toEqual([]);
  });

  it("reports the file and the invalid field", () => {
    const source = validSource.replace("categories: [backend]", "categories: [frontend]");
    expect(() => parseProject("example", source)).toThrow(/example\.mdx[\s\S]*categories/);
  });

  it("rejects unknown fields so typos fail the build", () => {
    const source = validSource.replace("order: 2", "order: 2\ntaglne: typo");
    expect(() => parseProject("example", source)).toThrow(/taglne/);
  });

  it("rejects slugs that are not URL-friendly", () => {
    expect(() => parseProject("Bad Slug", validSource)).toThrow(/Invalid project slug/);
  });
});

describe("sortProjects", () => {
  it("orders by tier, then by order", () => {
    const sorted = sortProjects([
      project({ slug: "c", tier: "secondary", order: 1 }),
      project({ slug: "b", tier: "featured", order: 2 }),
      project({ slug: "a", tier: "featured", order: 1 }),
      project({ slug: "f", tier: "flagship", order: 9 }),
    ]);
    expect(sorted.map((p) => p.slug)).toEqual(["f", "a", "b", "c"]);
  });
});

describe("filterByCategory", () => {
  const projects = [
    project({ slug: "a", categories: ["systems"] }),
    project({ slug: "b", categories: ["backend", "full-stack"] }),
  ];

  it("returns everything without a category", () => {
    expect(filterByCategory(projects, null)).toHaveLength(2);
  });

  it("keeps projects in the category", () => {
    expect(filterByCategory(projects, "full-stack").map((p) => p.slug)).toEqual(["b"]);
  });
});

describe("content/projects", () => {
  it("every project file is valid and slugs are unique", () => {
    const projects = getAllProjects();
    expect(projects.length).toBeGreaterThan(0);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("has exactly one flagship", () => {
    expect(getAllProjects().filter((p) => p.tier === "flagship")).toHaveLength(1);
  });

  it("every cover exists in public/ with the declared PNG dimensions", () => {
    for (const { slug, cover } of getAllProjects()) {
      if (!cover) continue;
      const file = path.join(process.cwd(), "public", cover.src);
      expect(fs.existsSync(file), `${slug}: ${cover.src} is missing`).toBe(true);
      // PNG stores width and height as big-endian uint32s at bytes 16-23 (IHDR chunk).
      const header = fs.readFileSync(file).subarray(0, 24);
      expect([header.readUInt32BE(16), header.readUInt32BE(20)], slug).toEqual([
        cover.width,
        cover.height,
      ]);
    }
  });
});
