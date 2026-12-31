import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block border border-rule px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
