import type { Award, Education } from "@/content/profile";
import { formatPeriod } from "@/lib/format";

type AboutSectionProps = {
  bio: string[];
  education: Education[];
  awards: Award[];
};

export function AboutSection({ bio, education, awards }: AboutSectionProps) {
  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="space-y-6 text-xl leading-relaxed">
        {bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <div className="space-y-12">
        <div>
          <h3 className="font-mono text-xs tracking-widest text-accent-text uppercase">
            Education
          </h3>
          <ol className="mt-4 space-y-5">
            {education.map((item) => (
              <li key={item.school}>
                <p className="font-bold">{item.school}</p>
                <p className="text-muted">{item.program}</p>
                <p className="font-mono text-sm text-muted">{formatPeriod(item.start, item.end)}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="font-mono text-xs tracking-widest text-accent-text uppercase">Awards</h3>
          <ul className="mt-4 space-y-5">
            {awards.map((award) => (
              <li key={award.title} className="border-l-4 border-accent pl-4">
                <p className="font-bold">
                  {award.title} <span className="font-mono text-sm text-muted">{award.year}</span>
                </p>
                <p className="text-muted">{award.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
