import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bg/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="shrink-0 text-lg font-black tracking-tight">
          {site.name}
          <span className="text-accent">.</span>
        </a>
        <nav aria-label="Sections" className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="underline-offset-4 hover:text-accent-text hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="bg-accent px-3 py-1.5 font-semibold text-accent-ink transition-opacity hover:opacity-85 sm:hidden"
          >
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </Container>
    </header>
  );
}
