# William Huang — Portfolio

A one-page personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4 and MDX. See
[PLAN.md](PLAN.md) for goals, content model, architecture and milestones.

## Develop

```sh
npm install
npm run dev        # http://localhost:3000
```

## Checks

```sh
npm run check      # lint, typecheck, format check, unit tests
npm run build      # production build
```

CI runs the same checks plus a build on every push and pull request.

## Adding a project

Add `content/projects/<slug>.mdx` (copy an existing one for the frontmatter) and its images under
`public/projects/<slug>/`. `npm test` fails with the file and field if anything is invalid.

## Structure

```
app/                 The page and layout only
components/          ui/ primitives, layout/, home/, project/, profile/, mdx/ (write-up components)
content/projects/    One MDX write-up per project; frontmatter validated with Zod at build time
content/profile.ts   Experience, education, awards and skills
lib/                 Site config, content loader, formatting (unit-tested)
tests/unit/          Vitest
```
