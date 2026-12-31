import type { Metadata } from "next";
import { ContactBlock } from "@/components/profile/ContactBlock";
import { ExperienceList } from "@/components/profile/ExperienceList";
import { SkillGrid } from "@/components/profile/SkillGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { awards, bio, education, experience, skillGroups } from "@/content/profile";
import { getProjectSlugs } from "@/lib/content/projects";
import { formatPeriod } from "@/lib/format";

export const metadata: Metadata = {
  title: "About",
  description:
    "Software Engineering student at Université Laval and Schulich Leader, with experience at Morgan Stanley and in quantitative development.",
};

export default function AboutPage() {
  return (
    <Container className="py-16 sm:py-24">
      <h1 className="text-5xl font-black tracking-tighter sm:text-7xl">
        About<span className="text-accent">.</span>
      </h1>
      <div className="mt-10 max-w-3xl space-y-6 text-xl leading-relaxed">
        {bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <section aria-labelledby="experience" className="mt-24">
        <SectionHeading id="experience" index="01" title="Experience" />
        <ExperienceList items={experience} projectSlugs={getProjectSlugs()} />
      </section>

      <section aria-labelledby="education" className="mt-24">
        <SectionHeading id="education" index="02" title="Education" />
        <ol className="divide-y divide-rule border-y border-rule">
          {education.map((item) => (
            <li key={item.school} className="grid gap-3 py-8 md:grid-cols-[14rem_1fr] md:gap-8">
              <p className="font-mono text-sm text-muted">{formatPeriod(item.start, item.end)}</p>
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{item.school}</h3>
                <p className="mt-1 text-muted">{item.program}</p>
                {item.details.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-accent">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="awards" className="mt-24">
        <SectionHeading id="awards" index="03" title="Awards" />
        <ul className="grid gap-6 md:grid-cols-3">
          {awards.map((award) => (
            <li key={award.title} className="border-t-4 border-accent pt-4">
              <p className="font-mono text-sm text-muted">{award.year}</p>
              <h3 className="mt-1 text-xl font-bold">{award.title}</h3>
              <p className="mt-2 text-muted">{award.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills" className="mt-24">
        <SectionHeading id="skills" index="04" title="Toolbox" />
        <SkillGrid groups={skillGroups} />
      </section>

      <div className="mt-24">
        <ContactBlock />
      </div>
    </Container>
  );
}
