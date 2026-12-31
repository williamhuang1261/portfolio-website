# Portfolio Website — Plan

A personal portfolio that presents a small number of strong projects in depth, rather than a long
list of repos. Each featured project gets a case-study page: the problem, the architecture, the
measured results, and links to the live demo and source.

## 1. Goals

- A visitor (recruiter, engineer, interviewer) should understand **who William is and what he is
  good at within 30 seconds** on the home page.
- Positioning: **systems, backend and ML infrastructure engineer who also ships full-stack
  products.** Systems/backend/ML-infra work leads; full-stack work is presented as a real strength,
  not a footnote.
- Each project should **prove a claim with evidence**: numbers, figures, a live demo, and the
  **architecture and code quality** behind it (see §5).
- The site itself is a code sample: clean architecture, typed, tested, documented.
- Fast, accessible, and good on phones. Lighthouse 95+ in every category.
- Easy to update: adding a project means one content file and a few images.

Non-goals for v1: a blog, a CMS, comments, analytics dashboards, i18n.

## 2. Positioning & copy

- **Hero:** "William Huang — Software engineer building fast systems, backends and ML
  infrastructure." Subline: Software Engineering at Université Laval · Schulich Leader ·
  previously Morgan Stanley.
- **CTAs:** Projects · GitHub · LinkedIn · Email. (No résumé PDF in v1.)
- **Proof strip** under the hero (big bold numbers): `1.5× faster than FAISS` · `100M vectors on
a laptop` · `78% faster deployments at Morgan Stanley` · `452 automated tests`.

## 3. Featured projects

Ordered to lead with systems/backend/ML infra, with full-stack close behind.

| Tier      | Project                                  | Angle                                                                                                                                                                   | Source                        |
| --------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Flagship  | **Enterprise-scale vector search**       | Systems + ML infra: C++20, SIMD, SSD-resident indexes, distributed search, WASM demo                                                                                    | Local repo, live dashboard    |
| Featured  | **Quantitative Research Platform**       | Backend architecture: 13-module plugin architecture, 452 tests, C++/OpenMP module                                                                                       | Résumé, GitHub                |
| Featured  | **Mijoté**                               | Full-stack + ML infra: founder/CEO, 8-person team, Next.js + PostgreSQL platform in beta with 50+ testers, LSH-based recommendation search (−60% latency), 11 languages | Résumé, mijote.app            |
| Featured  | **Basket — grocery price optimization**  | Algorithms + search infra: approximation 5–1000× faster than brute force within 1–6% of optimal; hybrid semantic/keyword search                                         | Résumé, GitHub                |
| Featured  | **Numerical mathematics: interpolation** | Numerical computing from scratch, tested against SciPy, deployed web app + API                                                                                          | Local repo, live on Vercel    |
| Featured  | **Roomies**                              | Full-stack product with real users; serverless lookup with graceful fallback                                                                                            | Local repo, live on Netlify   |
| Secondary | **Norsk** (iOS)                          | Native Swift app + widget, shared app group                                                                                                                             | Local repo, needs screenshots |
| Secondary | **Trading strategizer**                  | Layered Python/C++ architecture with file/JSON contracts between layers                                                                                                 | Local repo, needs screenshots |
| Secondary | **Xmas Lights** (macOS)                  | Polished native Swift menu-bar app                                                                                                                                      | Local repo, needs a GIF       |

Quant Research Platform, Basket and Mijoté come from the résumé and aren't cloned locally. Quant
and Basket will be written from their GitHub repos; Mijoté from the résumé and mijote.app (company
work, so no private code is shown).

## 4. Site map

**A single page** (changed from multiple pages on 2026-12-31 so a recruiter sees everything in one
scroll):

```
/            #top         Availability badge, headline, CTAs, proof strip
             #work        01 Selected work: one row per project (pitch, links, cover, metrics);
                          "How it's built" expands the full write-up in place (<details>)
                          · More projects (secondary tier)
             #experience  02 Experience
             #about       03 About: bio, education, awards
             #skills      04 Toolbox
             #contact     Contact panel
```

Sticky header with section anchors. Old URLs (`/projects`, `/projects/:slug`, `/about`) redirect
permanently to the matching anchor.

## 5. Architecture & clean code in each case study

Each project page has an **Engineering** section, so architecture and code quality are part of
every write-up and not just mentioned in passing:

- **Architecture diagram:** inline SVG (theme-aware) showing modules/layers and how data flows
  between them, e.g. vector search: harness → index types → storage → coordinator/shards;
  trading strategizer: data → C++ engine → UI over JSON contracts; quant platform: core +
  plugins.
- **Design decisions:** 2–4 short "we chose X over Y because Z" entries (e.g. plugin
  architecture so modules are independently testable and swappable; Roomies falls back to
  building + room grouping so registration never breaks).
- **Quality signals**, shown as a compact strip from frontmatter: test count, test framework,
  CI, sanitizers/static analysis, benchmark methodology, documentation.
- **Code tour:** 1–3 short, annotated snippets that show clean code (a well-factored interface,
  a SIMD kernel, a plugin contract), each linking to the file on GitHub.

## 6. Tech stack

| Concern         | Choice                                                                                                                | Reason                                                |
| --------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Framework       | Next.js (latest, App Router), TypeScript strict, React Server Components                                              | Requested; every page is statically generated         |
| Styling         | Tailwind CSS v4 + CSS-variable design tokens                                                                          | Consistent design system, easy theming                |
| Content         | MDX in `content/projects/*.mdx`, frontmatter validated with Zod at build time                                         | Long-form content in git; a bad field fails the build |
| Code snippets   | Shiki (build-time highlighting)                                                                                       | No client JS, matches theme                           |
| Images          | `next/image`, assets in `public/projects/<slug>/`                                                                     | Sizing, lazy loading                                  |
| Animation       | Motion, used sparingly; respects `prefers-reduced-motion`                                                             | Polish without cost                                   |
| Theme           | Inline `<head>` script + CSS tokens (`lib/theme.ts`), no library                                                      | No flash, pages stay static, one less dependency      |
| SEO             | Metadata API, `sitemap.ts`, `robots.ts`, per-project OG images                                                        | Good link previews                                    |
| Contact         | `mailto:` + LinkedIn                                                                                                  | Keeps v1 fully static                                 |
| Quality         | ESLint, Prettier, `tsc --noEmit`, Vitest (content loader), Playwright smoke + axe accessibility checks, Lighthouse CI | The site's own code quality is on display             |
| Hosting         | Vercel, default `*.vercel.app` domain; GitHub Actions CI                                                              | Zero-config deploys, preview URL per PR               |
| Package manager | npm (Node 24, npm 11 installed)                                                                                       | No extra tooling                                      |

## 7. Content model

```ts
// content/projects/<slug>.mdx frontmatter (Zod schema in lib/content/schema.ts).
// The slug is the file name; unknown keys fail the build.
{
  title: string
  tagline: string                    // one sentence for cards
  tier: "flagship" | "featured" | "secondary"
  order: number
  date: string
  categories: ("systems" | "backend" | "ml-infra" | "full-stack" | "native")[]
  stack: string[]
  metrics?: { value: string; label: string }[]        // "0.055 ms" / "per query at 96% recall"
  engineering?: {
    architecture: string                              // "Plugin-based, 13 modules"
    tests?: string                                    // "452 JUnit tests"
    ci?: string                                       // "GitHub Actions"
    tooling?: string[]                                // ["ASan", "UBSan", "Catch2"]
  }
  links: { demo?: string; repo?: string; docs?: string }
  cover?: { src: string; alt: string }
  status?: "live" | "archived" | "in-progress"
}
```

Body: **Overview → Problem → Architecture (diagram, decisions, code) → Results → Takeaways**. MDX
components: `<Figure>`, `<Metric>`, `<ArchitectureDiagram>`, `<Decision>`, `<CodeTour>`,
`<DemoEmbed>`, `<Callout>`.

## 8. Code architecture (of the site itself)

Content, domain logic and UI are kept separate so each can change without touching the others:

```
app/                       Routes only: fetch data via lib/, render components
  layout.tsx, page.tsx, not-found.tsx, sitemap.ts, robots.ts
  projects/page.tsx
  projects/[slug]/page.tsx, opengraph-image.tsx
  about/page.tsx
components/
  ui/                      Primitives: Button, Badge, Section, Heading (no domain knowledge)
  layout/                  Header, Footer, ThemeToggle
  project/                 ProjectCard, MetricStrip, QualityStrip, TagFilter
  mdx/                     Components exposed to MDX
content/
  projects/*.mdx
  profile.ts               Experience, education, awards, skills (typed data from the résumé)
lib/
  content/schema.ts        Zod schemas
  content/projects.ts      Load, validate, sort, filter projects (pure, unit-tested)
  site.ts                  Name, links, nav
public/
  projects/<slug>/         Images
tests/
  unit/                    Vitest
  e2e/                     Playwright + axe
```

Rules: server components by default and `"use client"` only where interaction needs it; no
`any`; components take typed props and never read files themselves; one component per file.

## 9. Design direction: minimal but bold

- **Type does the work:** very large, heavy display headings (e.g. Geist or Inter Tight at
  800–900 weight, tight tracking), a monospace for numbers and code (Geist Mono / JetBrains Mono).
- **Palette:** near-black on off-white (and the reverse in dark mode) plus **one accent: signal
  orange** (around `#FF5A1F`, tuned per theme for contrast), used only for emphasis and links.
- **Layout:** strong 12-column grid, generous whitespace, thin 1px rules between sections, no
  shadows/gradients/glassmorphism.
- **Numbers as headlines:** metrics are set big in mono, so evidence is the visual hook.
- **Motion:** subtle reveal on scroll and hover underline. Nothing bouncy.

## 10. About page content (from the résumé)

- **Education:** Université Laval, BEng Software Engineering (2024–2028, GPA 3.8/4.0); NTNU
  exchange (Aug–Dec 2026); CEGEP St-Lawrence (36 R score, 4× Dean's Honour List).
- **Experience:**
  - Morgan Stanley, Summer Technology Analyst (2026): −78% deployment time for electronic
    trading infrastructure, −40% operator errors, −89% bug detection time.
  - Lakeroad Asset Management, Quantitative Development Intern (2025): −21% backtesting time,
    −59% deployment time via GCP CI/CD migration.
  - Mijoté Inc., Founder & CEO (2025–present): 8-person team, full-stack recipe platform in
    beta, LSH-based search −60% query latency, 11 languages. Links to its project page.
- **Awards:** Schulich Leader Scholar ($120,000), CSGames 2026, 2nd of 25 teams.
- **Certification:** Google Cybersecurity Professional Certificate.
- **Skills:** grouped as Systems (C++, C, Go, Linux), Backend (Java, Spring Boot, Python,
  PostgreSQL, MongoDB), ML infra & cloud (Vertex AI, GCP, Docker, vector search), Full-stack
  (TypeScript, Next.js, Node.js, Swift, Kotlin), DevOps (Jenkins, GitHub Actions).
- **Privacy:** the phone number from the résumé is **not** published. Contact is email + LinkedIn.
  No résumé PDF in v1.

## 11. Milestones

1. **Scaffold:** `create-next-app` (TS, Tailwind, ESLint, App Router), Prettier, Vitest,
   design tokens, fonts, header/footer, dark mode, CI workflow. Push to GitHub, connect Vercel.
2. **Content pipeline:** Zod schema, project loader + unit tests, MDX components,
   `/projects` and `/projects/[slug]`; vector search end to end, including its Engineering
   section.
3. **Home & About:** hero, proof strip, flagship spotlight, featured grid, experience, skills.
4. **Remaining projects:** write case studies with architecture diagrams; collect screenshots
   for Norsk, Trading strategizer and Xmas Lights; pull Quant platform and Basket from GitHub;
   write Mijoté from the résumé and mijote.app.
5. **Polish:** OG images, sitemap, 404, motion, accessibility, responsive QA.
6. **Ship:** Playwright + axe + Lighthouse in CI, production deploy on `*.vercel.app`.

## 12. Decisions log

- Mijoté gets its own project page.
- No résumé PDF in v1.
- Accent color: signal orange.
- Domain: default `*.vercel.app` (live at https://william-portfolio-ten.vercel.app).
- One-page site; project write-ups expand in place.
- Contact line: open to internship opportunities.
- Quant Research Platform numbers come from the repo (19 modules, 594 tests), not the older résumé figures.
