import { FlagshipSpotlight } from "@/components/home/FlagshipSpotlight";
import { Hero } from "@/components/home/Hero";
import { ProofStrip } from "@/components/home/ProofStrip";
import { ProjectCard } from "@/components/project/ProjectCard";
import { ContactBlock } from "@/components/profile/ContactBlock";
import { ExperienceList } from "@/components/profile/ExperienceList";
import { SkillGrid } from "@/components/profile/SkillGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, skillGroups } from "@/content/profile";
import { getAllProjects } from "@/lib/content/projects";

export default function Home() {
  const projects = getAllProjects();
  const flagship = projects.find((p) => p.tier === "flagship");
  const featured = projects.filter((p) => p.tier === "featured");

  return (
    <Container>
      <Hero />
      <ProofStrip />

      <section aria-labelledby="work" className="mt-24">
        <SectionHeading
          id="work"
          index="01"
          title="Selected work"
          action={{ href: "/projects", label: "All projects" }}
        />
        {flagship && <FlagshipSpotlight project={flagship} />}
        {featured.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="experience" className="mt-24">
        <SectionHeading
          id="experience"
          index="02"
          title="Experience"
          action={{ href: "/about", label: "Full background" }}
        />
        <ExperienceList
          items={experience}
          variant="compact"
          projectSlugs={projects.map((p) => p.slug)}
        />
      </section>

      <section aria-labelledby="skills" className="mt-24">
        <SectionHeading id="skills" index="03" title="Toolbox" />
        <SkillGrid groups={skillGroups} />
      </section>

      <div className="mt-24">
        <ContactBlock />
      </div>
    </Container>
  );
}
