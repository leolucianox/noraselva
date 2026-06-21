import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** when true, image fills its (positioned) parent */
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

/**
 * Black & white image wrapper. Renders a neutral gray box (--color-line) behind
 * the photo so layout dimensions are always reserved even before the image loads.
 */
export function PlaceholderImage({
  src,
  alt,
  className,
  fill,
  width,
  height,
  sizes,
  priority,
}: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-line", className)}>
      <Image
        src={src}
        alt={alt}
        fill={fill ?? (width === undefined)}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes ?? "100vw"}
        priority={priority}
        className="h-full w-full object-cover grayscale"
      />
    </div>
  );
}
