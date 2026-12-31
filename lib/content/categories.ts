// Kept free of runtime dependencies so client components can import it.
export const categories = ["systems", "backend", "ml-infra", "full-stack", "native"] as const;

export type Category = (typeof categories)[number];

export const categoryLabels: Record<Category, string> = {
  systems: "Systems",
  backend: "Backend",
  "ml-infra": "ML infra",
  "full-stack": "Full-stack",
  native: "Native apps",
};
