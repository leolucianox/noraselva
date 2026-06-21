"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { useSpotlight } from "@/components/ui/spotlight-context";

type Props = {
  image: string;
  children?: React.ReactNode;
  className?: string;
};

/**
 * A solid accent layer sits over a photo. A radial mask that follows the cursor
 * (tracked at window level by SpotlightProvider) punches a hard-edged circular
 * hole in the accent, revealing the photo underneath — like a magnifying glass.
 * The header reads the same coords to paint its text white inside the circle.
 */
export function SpotlightReveal({ image, children, className }: Props) {
  const spot = useSpotlight();
  const fx = useMotionValue(-9999);
  const fy = useMotionValue(-9999);
  const radius = spot?.radius ?? 400;
  const sx = spot?.sx ?? fx;
  const sy = spot?.sy ?? fy;

  // hard edge (no feather): transparent inside, solid accent exactly at the radius
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${sx}px ${sy}px, transparent 0, transparent 100%, #000 100%)`;
  const ringLeft = useMotionTemplate`${sx}px`;
  const ringTop = useMotionTemplate`${sy}px`;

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
          width: radius * 2,
          height: radius * 2,
          x: "-50%",
          y: "-50%",
        }}
      />

      {/* foreground content (title, body, cta) */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
