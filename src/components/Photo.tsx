import Image from "next/image";
import photos from "@/data/photos.json";

export type PhotoName = keyof typeof photos;

type Props = {
  name: PhotoName;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** CSS object-position, to keep a face in frame when the photo is cropped. */
  position?: string;
};

/** A stock (later: the client's own) photo that fills its parent, with a blurred preview while it loads. */
export function Photo({ name, alt, sizes, className = "", priority = false, position = "center" }: Props) {
  const p = photos[name];
  return (
    <Image
      src={p.src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={p.blur}
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  );
}
