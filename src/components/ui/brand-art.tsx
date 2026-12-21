import Image from "next/image";

export function BrandArt({
  src,
  className = "",
  width = 1440,
  height = 800,
}: {
  src: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      unoptimized
      className={className}
    />
  );
}
