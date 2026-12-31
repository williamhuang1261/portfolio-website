export type NavItem = { href: string; label: string };

export const site = {
  name: "William Huang",
  title: "William Huang — Systems, backend & ML infrastructure",
  description:
    "Software engineer building fast systems, backends and ML infrastructure, and shipping full-stack products.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "william.huang.1261@gmail.com",
  links: {
    github: "https://github.com/williamhuang1261",
    linkedin: "https://www.linkedin.com/in/william-huang-22870a2b0/",
  },
  nav: [
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" },
  ] satisfies NavItem[],
} as const;
