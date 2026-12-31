import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="border-b border-rule">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-black tracking-tight">
          {site.name}
          <span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm font-medium">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-offset-4 hover:text-accent-text hover:underline"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </Container>
    </header>
  );
}
