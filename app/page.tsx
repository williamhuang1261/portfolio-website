import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

// Placeholder hero for milestone 1, to exercise the design tokens. The full home page
// (proof strip, flagship spotlight, featured grid) arrives in milestone 3.
export default function Home() {
  return (
    <Container className="py-20 sm:py-32">
      <p className="font-mono text-sm tracking-widest text-muted uppercase">Software engineer</p>
      <h1 className="mt-6 max-w-5xl text-5xl leading-[0.95] font-black tracking-tighter sm:text-7xl lg:text-8xl">
        Fast systems, backends and <span className="text-accent">ML infrastructure.</span>
      </h1>
      <p className="mt-8 max-w-2xl text-lg text-muted sm:text-xl">
        Software Engineering at Université Laval · Schulich Leader · previously Morgan Stanley. I
        also ship full-stack products.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="bg-accent px-5 py-3 font-semibold text-accent-ink transition-opacity hover:opacity-85"
        >
          See projects
        </Link>
        <a
          href={site.links.github}
          className="border border-fg px-5 py-3 font-semibold transition-colors hover:bg-fg hover:text-bg"
        >
          GitHub
        </a>
        <a
          href={site.links.linkedin}
          className="border border-fg px-5 py-3 font-semibold transition-colors hover:bg-fg hover:text-bg"
        >
          LinkedIn
        </a>
      </div>
    </Container>
  );
}
