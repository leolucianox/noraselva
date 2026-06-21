"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { SpotlightReveal } from "@/components/ui/spotlight-reveal";
import { useSpotlight } from "@/components/ui/spotlight-context";
import { hero } from "@/lib/content";

export function Hero() {
  const spot = useSpotlight();
  const fx = useMotionValue(-9999);
  const fy = useMotionValue(-9999);
  const fr = useMotionValue(400);
  const radius = spot?.radius ?? fr;
  const sx = spot?.sx ?? fx;
  const sy = spot?.sy ?? fy;

  // white text visible only inside the circle (matches the header pattern)
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${sx}px ${sy}px, #000 0, #000 100%, transparent 100%)`;

  const content = (
    <div className="flex h-full flex-col justify-center px-[var(--gutter)]">
      <h1 className="font-heading text-ink text-[clamp(4.5rem,15vw,13rem)] leading-[0.9]">
        {hero.title}
      </h1>

      <p className="font-body text-ink mt-8 max-w-[42ch] text-[1.15rem] leading-[1.5] tracking-[-0.02em]">
        {hero.body}
      </p>

      <div className="mt-12">
        <button
          type="button"
          className="font-meta text-ink bg-paper grid h-[110px] w-[290px] place-items-center rounded-[50%] border border-ink/80 text-[15px] tracking-[0.12em] transition-colors duration-300 hover:bg-ink hover:text-paper"
        >
          {hero.cta}
        </button>
      </div>
    </div>
  );

  return (
    <section id="home" className="snap-section relative h-svh w-full overflow-hidden">
      <SpotlightReveal image={hero.image} className="relative h-full w-full">
        <div className="relative h-full">
          {/* black base */}
          {content}

          {/* white layer, clipped to the spotlight circle */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 [&_h1]:!text-paper [&_p]:!text-paper"
            style={{ maskImage: mask, WebkitMaskImage: mask }}
            animate={{ opacity: spot?.active ? 1 : 0 }}
            transition={{ duration: 0.15 }}
          >
            {content}
          </motion.div>
        </div>
      </SpotlightReveal>
    </section>
  );
}
