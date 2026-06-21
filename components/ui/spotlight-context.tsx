"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  type MotionValue,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useIsMobile } from "@/lib/hooks";

type SpotlightValue = {
  /** spring-smoothed viewport coords (consumed by the masks) */
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  radius: number;
  /** true while the cursor is over the hero region */
  active: boolean;
};

const SpotlightContext = createContext<SpotlightValue | null>(null);

export function SpotlightProvider({
  children,
  radius = 400,
}: {
  children: React.ReactNode;
  radius?: number;
}) {
  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const sx = useSpring(x, { stiffness: 350, damping: 35, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 350, damping: 35, mass: 0.4 });
  const [active, setActive] = useState(false);

  // smaller lupa on mobile (2/3 of the desktop radius)
  const isMobile = useIsMobile();
  const effectiveRadius = isMobile ? Math.round((radius * 2) / 3) : radius;

  // Track the cursor at the window level (mousemove is fired reliably across all
  // browsers) so coords keep updating even over the interactive header.
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const hero = document.getElementById("home");
      if (!hero) {
        setActive(false);
        return;
      }
      const r = hero.getBoundingClientRect();
      setActive(
        e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom,
      );
    };
    const onLeave = () => setActive(false);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  return (
    <SpotlightContext.Provider value={{ sx, sy, radius: effectiveRadius, active }}>
      {children}
    </SpotlightContext.Provider>
  );
}

export const useSpotlight = () => useContext(SpotlightContext);
