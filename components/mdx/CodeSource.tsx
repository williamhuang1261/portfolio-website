import type { ReactNode } from "react";

type CodeSourceProps = {
  path: string;
  /** Link to the file on GitHub; omitted when the source isn't public. */
  href?: string;
  children: ReactNode;
};

/** Wraps a code block with the file it comes from and, when public, a link to it on GitHub. */
export function CodeSource({ path, href, children }: CodeSourceProps) {
  return (
    <div className="my-8 border border-rule">
      <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-2 font-mono text-xs">
        <span className="truncate text-muted">{path}</span>
        {href && (
          <a href={href} className="shrink-0 font-semibold text-accent-text hover:underline">
            View on GitHub ↗
          </a>
        )}
      </div>
      <div className="[&_pre]:my-0 [&_pre]:border-0">{children}</div>
    </div>
  );
}
