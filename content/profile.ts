// Profile data shown on the home and about pages, taken from the résumé.
// Dates are "YYYY-MM"; an absent end means "Present".

export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end?: string;
  /** One line used on the home page. */
  headline: string;
  highlights: string[];
  tools: string[];
  url?: string;
  /** Slug of a project page about this work, linked when that page exists. */
  projectSlug?: string;
};

export type Education = {
  school: string;
  program: string;
  start: string;
  end: string;
  details: string[];
};

export type Award = {
  title: string;
  year: string;
  description: string;
};

export type SkillGroup = {
  name: string;
  skills: string[];
};

export const bio = [
  "I'm a software engineering student at Université Laval in Quebec City, and a Schulich Leader. I like building the parts of a system that have to be fast and correct: search engines, backends, data pipelines and the infrastructure around machine learning.",
  "I've worked on electronic trading infrastructure at Morgan Stanley and on backtesting and cloud deployment at a quantitative asset manager. I also founded Mijoté, a recipe-sharing platform, where I lead a team of eight and build across the stack.",
  "I spent fall 2026 on exchange at NTNU in Norway. Most of my side projects start with a question I want to answer with measurements, then end up with a write-up and a demo.",
];

export const experience: Experience[] = [
  {
    company: "Morgan Stanley",
    role: "Summer Technology Analyst",
    location: "Montreal, QC",
    start: "2026-05",
    end: "2026-08",
    headline: "Cut operator deployment time 78% for electronic trading infrastructure.",
    highlights: [
      "Reduced operator deployment time 78% for electronic trading infrastructure by redesigning load balancer deployment.",
      "Slashed recurring operator errors 40% by building new automation tooling for routine operations tasks.",
      "Cut debugging time 49% and bug detection time 89% for binary package tools by building new monitoring features.",
    ],
    tools: ["Python", "Java", "Linux", "Git", "Jenkins"],
  },
  {
    company: "Mijoté Inc.",
    role: "Founder & CEO",
    location: "Quebec, QC",
    start: "2025-04",
    headline:
      "Leading an 8-person team building a full-stack recipe-sharing platform, now in beta.",
    highlights: [
      "Led an 8-member team building a full-stack recipe-sharing social platform, now in beta with 50+ testers.",
      "Lowered recipe recommendation query latency 60% by designing an AI search algorithm using locality-sensitive hashing.",
      "Reached 11-language localization by shipping a full-stack web application, with Kotlin and Swift apps planned.",
    ],
    tools: ["TypeScript", "Next.js", "PostgreSQL", "Python", "Vertex AI"],
    url: "https://mijote.app",
    projectSlug: "mijote",
  },
  {
    company: "Lakeroad Asset Management",
    role: "Quantitative Development Intern",
    location: "Quebec, QC",
    start: "2025-05",
    end: "2025-07",
    headline: "Shortened backtesting time 21% and deployment time 59% across $65M+ in fund assets.",
    highlights: [
      "Built algorithms for signal detection, financial modeling, backtesting and BI across $65M+ in fund assets.",
      "Shortened backtesting execution time 21% through architectural and algorithmic improvements.",
      "Trimmed deployment time 59% by migrating the firm's systems to Google Cloud through CI/CD pipelines.",
    ],
    tools: ["Python", "C++", "Go", "Docker", "PostgreSQL"],
  },
];

export const education: Education[] = [
  {
    school: "Université Laval",
    program: "BEng, Software Engineering · GPA 3.8 / 4.0",
    start: "2024-09",
    end: "2028-04",
    details: [
      "Member of the Cybersecurity Club and the AI Club.",
      "Courses: Data Structures & Algorithms, Advanced Programming (C++), Object-Oriented Programming.",
    ],
  },
  {
    school: "Norwegian University of Science and Technology (NTNU)",
    program: "Exchange semester",
    start: "2026-08",
    end: "2026-12",
    details: [],
  },
  {
    school: "CEGEP St-Lawrence",
    program: "Natural Sciences, Pure & Applied",
    start: "2022-09",
    end: "2024-05",
    details: ["36 R score, Dean's Honour List four times."],
  },
];

export const awards: Award[] = [
  {
    title: "Schulich Leader Scholar",
    year: "2024",
    description:
      "$120,000 scholarship, Canada's most prestigious STEM scholarship, selected from 300,000+ candidates.",
  },
  {
    title: "CSGames 2026, 2nd place of 25 teams",
    year: "2026",
    description:
      "Quebec's biggest coding competition: 72 hours across CTF, AI, agent and web programming.",
  },
  {
    title: "Google Cybersecurity Professional Certificate",
    year: "2025",
    description: "Google, via Coursera.",
  },
];

export const skillGroups: SkillGroup[] = [
  { name: "Systems", skills: ["C++", "C", "Go", "Linux", "SIMD", "Bash"] },
  { name: "Backend", skills: ["Java", "Spring Boot", "Python", "PostgreSQL", "MongoDB"] },
  {
    name: "ML infra & cloud",
    skills: ["Vector search", "Vertex AI", "Google Cloud", "Cloud Run", "Docker"],
  },
  {
    name: "Full-stack",
    skills: ["TypeScript", "Next.js", "React", "Node.js", "Swift", "Kotlin"],
  },
  { name: "Delivery", skills: ["GitHub Actions", "Jenkins", "CI/CD", "Testing"] },
];
