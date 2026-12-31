import { Hero } from "@/components/home/Hero";
import { ProofStrip } from "@/components/home/ProofStrip";
import { ProjectRow } from "@/components/project/ProjectRow";
import { AboutSection } from "@/components/profile/AboutSection";
import { ContactBlock } from "@/components/profile/ContactBlock";
import { ExperienceList } from "@/components/profile/ExperienceList";
import { SkillGrid } from "@/components/profile/SkillGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { awards, bio, education, experience, skillGroups } from "@/content/profile";
import { getAllProjects } from "@/lib/content/projects";

export default function Home() {
  const projects = getAllProjects();
  const main = projects.filter((p) => p.tier !== "secondary");
  const more = projects.filter((p) => p.tier === "secondary");

  return (
    <Container>
      <Hero />
      <ProofStrip />

      <section id="work" aria-labelledby="work-title" className="mt-24 scroll-mt-24">
        <SectionHeading id="work-title" index="01" title="Selected work" />
        {main.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i + 1} />
        ))}
        {more.length > 0 && (
          <>
            <h3 className="mt-16 mb-2 font-mono text-sm tracking-widest text-muted uppercase">
              More projects
            </h3>
            {more.map((project, i) => (
              <ProjectRow key={project.slug} project={project} index={main.length + i + 1} />
            ))}
          </>
        )}
      </section>

      <section id="experience" aria-labelledby="experience-title" className="mt-24 scroll-mt-24">
        <SectionHeading id="experience-title" index="02" title="Experience" />
        <ExperienceList items={experience} projectSlugs={projects.map((p) => p.slug)} />
      </section>

      <section id="about" aria-labelledby="about-title" className="mt-24 scroll-mt-24">
        <SectionHeading id="about-title" index="03" title="About" />
        <AboutSection bio={bio} education={education} awards={awards} />
      </section>

      <section id="skills" aria-labelledby="skills-title" className="mt-24 scroll-mt-24">
        <SectionHeading id="skills-title" index="04" title="Toolbox" />
        <SkillGrid groups={skillGroups} />
      </section>

      <div className="mt-24">
        <ContactBlock />
      </div>
    </Container>
  );
}
