import { z } from "zod";
import { categories } from "./categories";

const metricSchema = z.strictObject({
  value: z.string().min(1),
  label: z.string().min(1),
});

const engineeringSchema = z.strictObject({
  architecture: z.string().min(1),
  tests: z.string().optional(),
  ci: z.string().optional(),
  tooling: z.array(z.string()).default([]),
});

const linksSchema = z.strictObject({
  demo: z.url().optional(),
  repo: z.url().optional(),
  docs: z.url().optional(),
});

const coverSchema = z.strictObject({
  src: z.string().startsWith("/"),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const tiers = ["flagship", "featured", "secondary"] as const;

export const projectFrontmatterSchema = z.strictObject({
  title: z.string().min(1),
  tagline: z.string().min(1),
  tier: z.enum(tiers),
  order: z.number().int(),
  date: z.string().regex(/^\d{4}-\d{2}$/, "Use YYYY-MM"),
  status: z.enum(["live", "in-progress", "archived"]).default("live"),
  categories: z.array(z.enum(categories)).min(1),
  stack: z.array(z.string()).min(1),
  metrics: z.array(metricSchema).max(4).default([]),
  engineering: engineeringSchema,
  links: linksSchema.default({}),
  cover: coverSchema.optional(),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
export type Project = ProjectFrontmatter & { slug: string };
export type Tier = (typeof tiers)[number];
