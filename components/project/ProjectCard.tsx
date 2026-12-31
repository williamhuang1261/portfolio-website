import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/lib/content/schema";
import { CategoryList } from "./CategoryList";

export function ProjectCard({ project }: { project: Project }) {
  const isFlagship = project.tier === "flagship";
  const headline = project.metrics[0];

  return (
    <article
      className={`group relative flex flex-col border border-fg bg-bg transition-colors hover:border-accent ${
        isFlagship ? "md:col-span-2" : ""
      }`}
    >
      {project.cover && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-fg">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes={isFlagship ? "(min-width: 768px) 70vw, 100vw" : "(min-width: 768px) 35vw, 100vw"}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <CategoryList categories={project.categories} />
        <h3 className={`font-black tracking-tight ${isFlagship ? "text-4xl" : "text-2xl"}`}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="text-muted">{project.tagline}</p>
        {headline && (
          <p className="mt-auto pt-2">
            <span className="font-mono text-2xl font-bold">{headline.value}</span>{" "}
            <span className="text-sm text-muted">{headline.label}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
