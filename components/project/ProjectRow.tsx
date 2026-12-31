import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Project } from "@/lib/content/schema";
import { CategoryList } from "./CategoryList";
import { EngineeringPanel } from "./EngineeringPanel";
import { MetricStrip } from "./MetricStrip";

const linkLabels = { demo: "Live demo", repo: "Code", docs: "Docs" } as const;

type ProjectRowProps = {
  project: Project;
  index: number;
};

/**
 * One project on the page: the pitch a recruiter scans, then the full write-up
 * (architecture, decisions, code) folded into a native <details> so it costs no JavaScript.
 */
export async function ProjectRow({ project, index }: ProjectRowProps) {
  const { default: WriteUp } = await import(`@/content/projects/${project.slug}.mdx`);
  const isSecondary = project.tier === "secondary";
  const links = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).flatMap((key) => {
    const href = project.links[key];
    return href ? [{ key, href, label: linkLabels[key] }] : [];
  });

  return (
    <article
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="scroll-mt-24 border-t-2 border-fg py-10 sm:py-14"
    >
      <div
        className={`grid gap-8 ${project.cover ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start" : ""}`}
      >
        <div>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-sm text-muted">{String(index).padStart(2, "0")}</span>
            <CategoryList categories={project.categories} />
          </div>
          <h3
            id={`${project.slug}-title`}
            className={`mt-3 leading-[0.95] font-black tracking-tighter ${
              isSecondary ? "text-3xl sm:text-4xl" : "text-4xl sm:text-6xl"
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-5 max-w-2xl text-lg text-muted">{project.tagline}</p>
          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map(({ key, href, label }, i) => (
                <ButtonLink key={key} href={href} variant={i === 0 ? "primary" : "secondary"}>
                  {label} ↗
                </ButtonLink>
              ))}
            </div>
          )}
        </div>
        {project.cover && (
          <div className="border border-fg">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              sizes="(min-width: 1024px) 55vw, 100vw"
              preload={project.tier === "flagship"}
              className="h-auto w-full"
            />
          </div>
        )}
      </div>

      <div className="mt-8">
        <MetricStrip metrics={project.metrics} />
      </div>

      <details className="group mt-6">
        <summary className="inline-flex cursor-pointer list-none items-center gap-3 border border-fg px-4 py-2.5 font-semibold transition-colors select-none hover:bg-fg hover:text-bg [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden="true"
            className="font-mono text-accent transition-transform group-open:rotate-90 motion-reduce:transition-none"
          >
            ▸
          </span>
          <span className="group-open:hidden">How it&apos;s built</span>
          <span className="hidden group-open:inline">Hide details</span>
          <span className="hidden font-mono text-xs font-normal opacity-70 sm:inline">
            architecture · decisions · code
          </span>
        </summary>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="mdx min-w-0 text-lg">
            <WriteUp />
          </div>
          <div>
            <div className="lg:sticky lg:top-24">
              <EngineeringPanel engineering={project.engineering} stack={project.stack} />
            </div>
          </div>
        </div>
      </details>
    </article>
  );
}
