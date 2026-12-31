import type { ReactNode } from "react";

type DecisionProps = {
  title: string;
  children: ReactNode;
};

export function Decision({ title, children }: DecisionProps) {
  return (
    <section className="my-6 border-l-4 border-accent pl-5">
      <p className="font-mono text-xs tracking-widest text-muted uppercase">Decision</p>
      <h5 className="mt-1 text-lg font-bold">{title}</h5>
      <div className="mt-2 text-muted [&>p]:my-2">{children}</div>
    </section>
  );
}
