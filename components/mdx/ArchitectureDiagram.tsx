type Layer = {
  name: string;
  nodes: string[];
};

type ArchitectureDiagramProps = {
  layers: Layer[];
  caption?: string;
};

/** Layers top to bottom, each with its components; arrows show the direction of calls/data. */
export function ArchitectureDiagram({ layers, caption }: ArchitectureDiagramProps) {
  return (
    <figure className="my-10">
      <ol className="border border-fg">
        {layers.map((layer, i) => (
          <li key={layer.name} className="grid gap-3 p-4 sm:grid-cols-[10rem_1fr] sm:items-center">
            {i > 0 && (
              <span
                aria-hidden="true"
                className="col-span-full -mt-4 mb-1 block text-center font-mono text-accent"
              >
                ↓
              </span>
            )}
            <span className="font-mono text-xs tracking-widest text-muted uppercase">
              {layer.name}
            </span>
            <ul className="flex flex-wrap gap-2">
              {layer.nodes.map((node) => (
                <li
                  key={node}
                  className="border border-rule bg-bg px-3 py-1.5 font-mono text-sm leading-tight"
                >
                  {node}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
