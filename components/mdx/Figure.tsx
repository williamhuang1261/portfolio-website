import Image from "next/image";

type FigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

// Figures are charts exported on a light background, so they sit on a light card in both themes.
export function Figure({ src, alt, width, height, caption }: FigureProps) {
  return (
    <figure className="my-10">
      <div className="border border-rule bg-[#fcfcfb] p-2 sm:p-4">
        <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
