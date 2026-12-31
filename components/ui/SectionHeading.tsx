import Link from "next/link";

type SectionHeadingProps = {
  id: string;
  index: string;
  title: string;
  action?: { href: string; label: string };
};

export function SectionHeading({ id, index, title, action }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t-2 border-fg pt-6">
      <h2 id={id} className="text-4xl font-black tracking-tighter sm:text-5xl">
        <span className="mr-4 align-top font-mono text-sm font-normal tracking-normal text-accent-text">
          {index}
        </span>
        {title}
      </h2>
      {action && (
        <Link
          href={action.href}
          className="font-mono text-sm font-semibold underline-offset-4 hover:text-accent-text hover:underline"
        >
          {action.label} →
        </Link>
      )}
    </div>
  );
}
