const proofs = [
  { value: "1.5×", label: "faster than FAISS, in a vector search engine written from scratch" },
  { value: "100M", label: "vectors indexed and searched on a 16 GB laptop" },
  { value: "−78%", label: "operator deployment time for trading infrastructure at Morgan Stanley" },
  { value: "594", label: "automated tests behind a 19-module plugin architecture" },
];

export function ProofStrip() {
  return (
    <section aria-label="Highlights">
      <dl className="grid grid-cols-2 gap-px border-y-2 border-fg bg-rule lg:grid-cols-4">
        {proofs.map((proof) => (
          <div key={proof.value} className="flex flex-col-reverse gap-3 bg-bg px-1 py-8 sm:px-6">
            <dt className="text-sm text-muted">{proof.label}</dt>
            <dd className="font-mono text-4xl font-bold tracking-tight sm:text-5xl">
              {proof.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
