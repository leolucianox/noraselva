"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  type MotionValue,
  useMotionValue,
  useSpring,
} from "framer-motion";

type SpotlightValue = {
  /** spring-smoothed viewport coords (consumed by the masks) */
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  /** reveal radius in px — fixed on hover devices, scroll-driven on touch */
  radius: MotionValue<number>;
  /** true while the hero region should be revealed */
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
  const radiusMV = useMotionValue(radius);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const hoverCapable = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (hoverCapable) {
      // DESKTOP: the circle follows the cursor with a fixed radius.
      radiusMV.set(radius);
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
    }

    // TOUCH: the circle is centered and its radius grows as the hero scrolls,
    // revealing the photo with the scroll gesture (no hover needed).
    const peek = Math.round((radius * 2) / 3) * 0.6; // small initial reveal
    const place = () => {
      x.set(window.innerWidth / 2);
      y.set(window.innerHeight * 0.42);
    };
    const update = () => {
      const hero = document.getElementById("home");
      const h = hero?.offsetHeight ?? window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / (h * 0.7)));
      const maxR = Math.hypot(window.innerWidth, window.innerHeight); // cover screen
      radiusMV.set(peek + progress * (maxR - peek));
      setActive(window.scrollY < h);
    };
    place();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", place);
    };
  }, [radius, radiusMV, x, y]);

  return (
    <SpotlightContext.Provider value={{ sx, sy, radius: radiusMV, active }}>
      {children}
    </SpotlightContext.Provider>
  );
}

export const useSpotlight = () => useContext(SpotlightContext);
