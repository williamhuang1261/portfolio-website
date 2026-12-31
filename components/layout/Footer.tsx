import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

const footerLinks = [
  { href: site.links.github, label: "GitHub" },
  { href: site.links.linkedin, label: "LinkedIn" },
  { href: `mailto:${site.email}`, label: "Email" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <Container className="flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{site.name} · Systems, backend & ML infrastructure</p>
        <ul className="flex gap-6">
          {footerLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-medium text-fg underline-offset-4 hover:text-accent-text hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
