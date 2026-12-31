import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

const variants = {
  primary: "bg-accent text-accent-ink hover:opacity-85",
  secondary: "border border-fg hover:bg-fg hover:text-bg",
};

/** Internal paths use client-side navigation; anything else is a plain link. */
export function ButtonLink({ href, children, variant = "secondary" }: ButtonLinkProps) {
  const className = `inline-block px-5 py-3 font-semibold transition ${variants[variant]}`;
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
