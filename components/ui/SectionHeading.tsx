type SectionHeadingProps = {
  id: string;
  index: string;
  title: string;
};

export function SectionHeading({ id, index, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 border-t-2 border-fg pt-6">
      <h2 id={id} className="text-4xl font-black tracking-tighter sm:text-5xl">
        <span className="mr-4 align-top font-mono text-sm font-normal tracking-normal text-accent-text">
          {index}
        </span>
        {title}
      </h2>
    </div>
  );
}
