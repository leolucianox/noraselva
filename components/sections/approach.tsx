"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";
import { approach } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useCenteredActive, useIsMobile } from "@/lib/hooks";

export function Approach() {
  const [active, setActive] = useState(0);
  const isMobile = useIsMobile();
  const { setRef, active: centered } = useCenteredActive(
    approach.items.length,
    isMobile,
  );

  // on mobile, the card centered in the viewport becomes the active (accent) one
  useEffect(() => {
    if (isMobile && centered >= 0) setActive(centered);
  }, [isMobile, centered]);

  return (
    <section id="why-us" className="snap-section bg-paper flex min-h-svh w-full flex-col justify-center overflow-hidden py-16">
      {/* banner */}
      <Marquee speed={26} gap="5rem" className="border-ink/10 border-y py-5">
        <span className="font-heading text-ink text-[clamp(2.6rem,5vw,4.4rem)] font-bold leading-none">
          {approach.marquee}
        </span>
      </Marquee>

      <div className="mt-16 grid grid-cols-1 gap-10 px-[var(--gutter)] lg:grid-cols-[1fr_440px] lg:gap-20">
        {/* list */}
        <ul className="self-center">
          {approach.items.map((item, i) => (
            <li key={i}>
              <button
                ref={setRef(i)}
                type="button"
                onPointerEnter={() => !isMobile && setActive(i)}
                onFocus={() => !isMobile && setActive(i)}
                className={cn(
                  "font-meta text-ink block w-full border-ink/15 border px-6 py-6 text-left text-[1.1rem] uppercase tracking-[0.03em] transition-colors duration-300",
                  i !== 0 && "border-t-0",
                  active === i ? "bg-brand" : "bg-transparent",
                )}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* image stage */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-line lg:h-[520px] lg:w-[440px]">
          <AnimatePresence>
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={approach.items[active].image}
                alt={approach.items[active].label}
                fill
                sizes="440px"
                className="object-cover grayscale"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
