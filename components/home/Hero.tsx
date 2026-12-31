import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="py-16 sm:py-28">
      <p className="font-mono text-sm tracking-widest text-muted uppercase">
        {site.name} · Software engineer
      </p>
      <h1
        id="hero-title"
        className="mt-6 max-w-5xl text-5xl leading-[0.92] font-black tracking-tighter sm:text-7xl lg:text-[6.5rem]"
      >
        Fast systems, backends and <span className="text-accent">ML infrastructure.</span>
      </h1>
      <p className="mt-8 max-w-2xl text-lg text-muted sm:text-xl">
        Software Engineering at Université Laval · Schulich Leader · previously Morgan Stanley. I
        also ship full-stack products, end to end.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/projects" variant="primary">
          See projects
        </ButtonLink>
        <ButtonLink href={site.links.github}>GitHub</ButtonLink>
        <ButtonLink href={site.links.linkedin}>LinkedIn</ButtonLink>
      </div>
    </section>
  );
}
