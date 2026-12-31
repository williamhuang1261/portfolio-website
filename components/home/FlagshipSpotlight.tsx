import Image from "next/image";
import { CategoryList } from "@/components/project/CategoryList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Project } from "@/lib/content/schema";

export function FlagshipSpotlight({ project }: { project: Project }) {
  return (
    <article className="grid border-2 border-fg lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <CategoryList categories={project.categories} />
        <h3 className="text-4xl leading-none font-black tracking-tighter sm:text-5xl">
          {project.title}
        </h3>
        <p className="text-lg text-muted">{project.tagline}</p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted">{metric.label}</dt>
              <dd className="font-mono text-2xl font-bold">{metric.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <ButtonLink href={`/projects/${project.slug}`} variant="primary">
            Read the case study
          </ButtonLink>
          {project.links.demo && <ButtonLink href={project.links.demo}>Live demo ↗</ButtonLink>}
        </div>
      </div>
      {project.cover && (
        <div className="relative min-h-72 border-t-2 border-fg lg:border-t-0 lg:border-l-2">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover object-left-top"
          />
        </div>
      )}
    </article>
  );
}
