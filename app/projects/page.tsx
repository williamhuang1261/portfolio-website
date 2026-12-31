import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/project/ProjectExplorer";
import { Container } from "@/components/ui/Container";
import { getAllProjects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Systems, backend, ML infrastructure and full-stack projects, each with its architecture and measured results.",
};

export default function ProjectsPage() {
  return (
    <Container className="py-16 sm:py-24">
      <h1 className="text-5xl font-black tracking-tighter sm:text-7xl">
        Projects<span className="text-accent">.</span>
      </h1>
      <p className="mt-6 mb-10 max-w-2xl text-lg text-muted">
        Each one has a write-up covering the problem, the architecture, the decisions behind it and
        the measured results.
      </p>
      <h2 className="sr-only">All projects</h2>
      <ProjectExplorer projects={getAllProjects()} />
    </Container>
  );
}
