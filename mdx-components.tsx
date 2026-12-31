import type { MDXComponents } from "mdx/types";
import { ArchitectureDiagram } from "@/components/mdx/ArchitectureDiagram";
import { CodeSource } from "@/components/mdx/CodeSource";
import { Decision } from "@/components/mdx/Decision";
import { Figure } from "@/components/mdx/Figure";

// Element styles for project write-ups, plus the components MDX files can use.
const components: MDXComponents = {
  // Write-ups render inside a project (an h3), so their ## and ### become h4 and h5.
  h2: (props) => (
    <h4
      className="mt-14 mb-5 border-t border-fg pt-5 text-2xl font-black tracking-tight first:mt-0 sm:text-3xl"
      {...props}
    />
  ),
  h3: (props) => <h5 className="mt-10 mb-3 text-xl font-bold" {...props} />,
  p: (props) => <p className="my-5 leading-relaxed" {...props} />,
  a: (props) => (
    <a
      className="font-medium text-accent-text underline underline-offset-4 hover:decoration-2"
      {...props}
    />
  ),
  ul: (props) => <ul className="my-5 list-disc space-y-2 pl-6 marker:text-accent" {...props} />,
  ol: (props) => <ol className="my-5 list-decimal space-y-2 pl-6 marker:text-muted" {...props} />,
  strong: (props) => <strong className="font-bold" {...props} />,
  table: (props) => (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b-2 border-fg px-3 py-2 font-semibold" {...props} />,
  td: (props) => <td className="border-b border-rule px-3 py-2 align-top" {...props} />,
  pre: (props) => (
    <pre className="my-8 overflow-x-auto border border-rule p-4 text-sm leading-6" {...props} />
  ),
  ArchitectureDiagram,
  CodeSource,
  Decision,
  Figure,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
