"use client";

import { motion } from "framer-motion";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { services } from "@/lib/content";
import { useCenteredActive, useIsMobile } from "@/lib/hooks";

function ServiceCard({
  service,
  active,
  cardRef,
}: {
  service: (typeof services)[number];
  active: boolean;
  cardRef: (el: HTMLElement | null) => void;
}) {
  return (
    <motion.article
      ref={cardRef}
      initial="rest"
      animate={active ? "hover" : "rest"}
      whileHover="hover"
      variants={{
        rest: { backgroundColor: "rgba(246,246,241,1)" },
        hover: { backgroundColor: "rgba(139,148,116,1)" },
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="border-ink/15 grid grid-cols-1 items-center gap-6 border-t px-[var(--gutter)] py-9 md:grid-cols-[36fr_30fr_34fr] md:gap-10 md:py-8"
    >
      {/* title */}
      <h3 className="font-heading text-ink text-[clamp(2.2rem,3.8vw,4rem)] leading-[1.02]">
        {service.title[0]}
        <br />
        {service.title[1]}
      </h3>

      {/* image — equal top/bottom margin via self-center */}
      <PlaceholderImage
        src={service.image}
        alt={service.title.join(" ")}
        width={420}
        height={210}
        sizes="30vw"
        className="h-[160px] w-full self-center md:h-[180px]"
      />

      {/* description */}
      <p className="font-meta text-ink/80 max-w-[46ch] text-[0.92rem] uppercase leading-[1.5] tracking-[0.02em]">
        {service.body}
      </p>
    </motion.article>
  );
}

export function Services() {
  const isMobile = useIsMobile();
  const { setRef, active } = useCenteredActive(services.length, isMobile);

  return (
    <section id="services" className="snap-section bg-paper flex min-h-svh w-full flex-col justify-center border-ink/15 border-b">
      {services.map((service, i) => (
        <ServiceCard
          key={i}
          service={service}
          active={active === i}
          cardRef={setRef(i)}
        />
      ))}
    </section>
  );
}
