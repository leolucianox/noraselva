"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { useSpotlight } from "@/components/ui/spotlight-context";

type Props = {
  image: string;
  children?: React.ReactNode;
  className?: string;
};

/**
 * A solid accent layer sits over a photo. A radial mask punches a hard-edged
 * circular hole that reveals the photo underneath. On hover devices the circle
 * follows the cursor (fixed radius); on touch its radius grows with scroll. Both
 * are driven by the shared SpotlightProvider, so the header/hero text can paint
 * white inside the same circle.
 */
export function SpotlightReveal({ image, children, className }: Props) {
  const spot = useSpotlight();
  const fx = useMotionValue(-9999);
  const fy = useMotionValue(-9999);
  const fr = useMotionValue(400);
  const radius = spot?.radius ?? fr;
  const sx = spot?.sx ?? fx;
  const sy = spot?.sy ?? fy;

  // hard edge (no feather): transparent inside, solid accent exactly at the radius
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${sx}px ${sy}px, transparent 0, transparent 100%, #000 100%)`;
  const ringLeft = useMotionTemplate`${sx}px`;
  const ringTop = useMotionTemplate`${sy}px`;
  const ringSize = useTransform(radius, (r) => r * 2);

  return (
    <div className={className}>
      {/* photo underneath */}
      <div className="absolute inset-0">
        <PlaceholderImage src={image} alt="" fill priority className="h-full w-full" />
      </div>

      {/* accent layer with a moving hole */}
      <motion.div
        className="bg-brand absolute inset-0"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      />

      {/* thin ring tracing the circle edge */}
      <motion.div
        aria-hidden
        className="border-ink pointer-events-none absolute rounded-full border"
        style={{
          left: ringLeft,
          top: ringTop,
          width: ringSize,
          height: ringSize,
          x: "-50%",
          y: "-50%",
        }}
      />

      {/* foreground content (title, body, cta) */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
