/**
 * Canonical origin for metadata and links: an explicit NEXT_PUBLIC_SITE_URL, else the production
 * domain Vercel provides at build time, else localhost for development.
 */
function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export type NavItem = { href: string; label: string };

export const site = {
  name: "William Huang",
  title: "William Huang — Systems, backend & ML infrastructure",
  description:
    "Software engineer building fast systems, backends and ML infrastructure, and shipping full-stack products.",
  url: siteUrl(),
  email: "william.huang.1261@gmail.com",
  links: {
    github: "https://github.com/williamhuang1261",
    linkedin: "https://www.linkedin.com/in/william-huang-22870a2b0/",
  },
  location: "Quebec City, Canada",
  nav: [
    { href: "#work", label: "Work" },
    { href: "#experience", label: "Experience" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ] satisfies NavItem[],
} as const;
