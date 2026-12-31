import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/lib/site";

export function ContactBlock() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 bg-accent p-8 text-accent-ink sm:p-14"
    >
      <h2
        id="contact-title"
        className="max-w-3xl text-4xl leading-none font-black tracking-tighter sm:text-6xl"
      >
        Let&apos;s build something fast.
      </h2>
      <p className="mt-6 max-w-xl text-lg">
        Open to internship opportunities in systems, backend and ML infrastructure.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="mt-8 inline-block font-mono text-base font-bold break-words underline decoration-2 underline-offset-4 sm:text-2xl"
      >
        {site.email}
      </a>
      <div className="mt-8 flex flex-wrap gap-3 [&_a]:border-accent-ink [&_a:hover]:bg-accent-ink [&_a:hover]:text-accent">
        <ButtonLink href={site.links.linkedin}>LinkedIn</ButtonLink>
        <ButtonLink href={site.links.github}>GitHub</ButtonLink>
      </div>
    </section>
  );
}
