"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Marquee } from "@/components/ui/marquee";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { work } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState(work.categories[0].id);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // vertical scroll progress drives horizontal travel of the gallery track
  const x = useTransform(scrollYProgress, [0, 1], ["2vw", "-78%"]);
  const items = work.itemsByCategory[cat];

  return (
    <section
      id="projects"
      ref={ref}
      className="snap-section bg-paper relative h-[320vh] w-full"
    >
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        {/* banner */}
        <Marquee
          speed={28}
          gap="5rem"
          className="bg-paper border-ink/10 mt-20 w-full border-y py-5"
        >
          <span className="font-heading text-ink text-[clamp(2.8rem,5.6vw,5rem)] font-bold leading-none">
            {work.marquee}
          </span>
        </Marquee>

        {/* category filter */}
        <div className="mt-6 flex flex-nowrap justify-center gap-2 px-[var(--gutter)] sm:flex-wrap sm:gap-3">
          {work.categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={cn(
                "font-meta border px-2.5 py-1.5 text-[9px] uppercase tracking-[0.04em] transition-colors duration-300 sm:px-5 sm:py-2 sm:text-[11px] sm:tracking-[0.06em]",
                cat === c.id
                  ? "bg-brand border-ink text-ink"
                  : "border-ink/20 text-ink/60 hover:border-ink/50 hover:text-ink",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* horizontal gallery (fills remaining height) */}
        <div className="flex flex-1 items-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={cat}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              style={{ x }}
              className="flex items-center gap-[6vw] will-change-transform"
            >
              {items.map((item, i) => (
                <figure key={item.caption} className="shrink-0">
                  <span aria-hidden className="font-meta invisible mb-3 block text-[11px]">
                    0{i + 1}
                  </span>
                  <PlaceholderImage
                    src={item.image}
                    alt={item.caption}
                    width={460}
                    height={600}
                    sizes="40vw"
                    className="h-[54vh] w-[clamp(240px,32vw,460px)]"
                  />
                  <figcaption className="font-meta text-ink mt-3 text-[11px] uppercase tracking-[0.03em]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
