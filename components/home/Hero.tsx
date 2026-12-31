import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="py-14 sm:py-24">
      <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm text-muted">
        <span className="inline-flex items-center gap-2 border border-fg px-3 py-1 font-semibold text-fg">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Open to internships
        </span>
        <span>{site.location}</span>
      </p>
      <h1
        id="hero-title"
        className="mt-8 max-w-5xl text-5xl leading-[0.92] font-black tracking-tighter sm:text-7xl lg:text-[6.5rem]"
      >
        {site.name} builds fast systems, backends and{" "}
        <span className="text-accent">ML infrastructure.</span>
      </h1>
      <p className="mt-8 max-w-2xl text-lg text-muted sm:text-xl">
        Software Engineering at Université Laval · Schulich Leader · previously Morgan Stanley. I
        also ship full-stack products, end to end.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="#work" variant="primary">
          See my work ↓
        </ButtonLink>
        <ButtonLink href={site.links.github}>GitHub</ButtonLink>
        <ButtonLink href={site.links.linkedin}>LinkedIn</ButtonLink>
        <ButtonLink href={`mailto:${site.email}`}>Email</ButtonLink>
      </div>
    </section>
  );
}
