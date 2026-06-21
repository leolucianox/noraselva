"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import Snap from "lenis/snap";
import { setLenis } from "@/lib/lenis";

/**
 * Animates window scroll with Lenis so native `position: sticky` / `fixed`
 * keep working. A Lenis Snap instance gently pulls the viewport toward the start
 * of each `.snap-section` once scrolling settles (proximity = soft, not locked).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // share with the nav (module store) and expose for screenshot tooling
    setLenis(lenis);
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    const snap = new Snap(lenis, {
      type: "proximity",
      duration: 0.9,
      distanceThreshold: "45%",
      debounce: 350,
    });

    // snap is desktop-only — it gets in the way on smaller screens
    const desktop = window.matchMedia("(min-width: 1024px)");
    let removers: Array<() => void> = [];
    const syncSnap = () => {
      removers.forEach((remove) => remove());
      removers = [];
      if (desktop.matches) {
        document.querySelectorAll<HTMLElement>(".snap-section").forEach((el) => {
          removers.push(snap.addElement(el, { align: ["start"] }));
        });
        snap.start();
      } else {
        snap.stop();
      }
    };
    syncSnap();
    desktop.addEventListener("change", syncSnap);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      desktop.removeEventListener("change", syncSnap);
      removers.forEach((remove) => remove());
      snap.destroy();
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
