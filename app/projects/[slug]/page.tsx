import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryList } from "@/components/project/CategoryList";
import { EngineeringPanel } from "@/components/project/EngineeringPanel";
import { MetricStrip } from "@/components/project/MetricStrip";
import { ProjectLinks } from "@/components/project/ProjectLinks";
import { Container } from "@/components/ui/Container";
import { getProject, getProjectSlugs } from "@/lib/content/projects";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Body } = await import(`@/content/projects/${slug}.mdx`);

  return (
    <Container className="py-12 sm:py-20">
      <Link href="/projects" className="font-mono text-sm text-muted hover:text-fg">
        ← All projects
      </Link>

      <header className="mt-10">
        <CategoryList categories={project.categories} />
        <h1 className="mt-4 max-w-5xl text-5xl leading-[0.95] font-black tracking-tighter sm:text-7xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-3xl text-xl text-muted sm:text-2xl">{project.tagline}</p>
        <div className="mt-8">
          <ProjectLinks links={project.links} />
        </div>
      </header>

      <div className="mt-12">
        <MetricStrip metrics={project.metrics} />
      </div>

      {project.cover && (
        <div className="mt-12 border border-fg">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes="(min-width: 1152px) 1152px, 100vw"
            preload
            className="h-auto w-full"
          />
        </div>
      )}

      <div className="mt-4 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="mdx min-w-0 text-lg">
          <Body />
        </article>
        <div className="lg:pt-16">
          <div className="lg:sticky lg:top-8">
            <EngineeringPanel engineering={project.engineering} stack={project.stack} />
          </div>
        </div>
      </div>
    </Container>
  );
}
