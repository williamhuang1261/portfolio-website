# William Huang — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS v4. See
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

## Structure

```
app/          Routes and layouts only
components/   ui/ (primitives) and layout/ (header, footer, theme toggle)
lib/          Site config and pure logic (unit-tested)
tests/unit/   Vitest
```
