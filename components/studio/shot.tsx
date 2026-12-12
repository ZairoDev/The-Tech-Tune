import Image from "next/image";
import type { StaticImageData } from "next/image";

export type StudioStill = {
  src: StaticImageData;
  alt: string;
  position?: string;
  fit?: "cover" | "contain";
};

export function StudioShot({
  still,
  className,
  priority = false,
  sizes = "(min-width: 900px) 46vw, 100vw",
}: {
  still: StudioStill;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={still.src}
        alt={still.alt}
        fill
        priority={priority}
        quality={85}
        sizes={sizes}
        placeholder="blur"
        style={{ objectFit: still.fit ?? "cover", objectPosition: still.position ?? "center" }}
      />
    </figure>
  );
}
