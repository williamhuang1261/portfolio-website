import { type Category, categoryLabels } from "@/lib/content/categories";

export function CategoryList({ categories }: { categories: readonly Category[] }) {
  return (
    <p className="font-mono text-xs tracking-widest text-accent-text uppercase">
      {categories.map((category) => categoryLabels[category]).join(" · ")}
    </p>
  );
}
