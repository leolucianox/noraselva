"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/content";
import { useActiveSection } from "@/lib/hooks";
import { getLenis } from "@/lib/lenis";
import { useSpotlight } from "@/components/ui/spotlight-context";
import { cn } from "@/lib/utils";

const ids = nav.map((n) => n.id);

/** The header bar content, rendered twice: a black interactive layer and a white
 *  layer clipped to the spotlight circle. */
function Bar({
  active,
  overlay,
  onLogo,
  onItem,
  onToggle,
  open,
}: {
  active: string;
  overlay?: boolean;
  onLogo?: () => void;
  onItem?: (id: string) => void;
  onToggle?: () => void;
  open?: boolean;
}) {
  return (
    <div className="flex items-center justify-between px-[var(--gutter)] py-5">
      <button
        type="button"
        onClick={onLogo}
        tabIndex={overlay ? -1 : 0}
        className={cn(
          "font-meta text-[11px] font-bold tracking-[0.08em]",
          overlay ? "text-paper pointer-events-none" : "text-ink pointer-events-auto",
        )}
      >
        {site.name}
      </button>

      <nav className={cn("hidden lg:block", overlay ? "" : "pointer-events-auto")}>
        <ul className="flex items-center gap-8">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={overlay ? undefined : () => onItem?.(item.id)}
                  tabIndex={overlay ? -1 : 0}
                  className={cn(
                    "relative py-1 font-meta text-[12px] uppercase tracking-[0.08em] transition-colors duration-300",
                    overlay
                      ? "text-paper pointer-events-none"
                      : isActive
                        ? "text-ink"
                        : "text-ink/45 hover:text-ink/80",
                  )}
                >
                  {item.label}
                  {isActive &&
                    (overlay ? (
                      <span className="bg-paper absolute -bottom-0.5 left-0 right-0 h-[2px]" />
                    ) : (
                      <motion.span
                        layoutId="nav-underline"
                        className="bg-ink absolute -bottom-0.5 left-0 right-0 h-[2px]"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ))}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={onToggle}
        tabIndex={overlay ? -1 : 0}
        className={cn(
          "lg:hidden",
          overlay ? "text-paper pointer-events-none" : "text-ink pointer-events-auto",
        )}
      >
        {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
      </button>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const spot = useSpotlight();

  // fallbacks keep hook order stable if the provider is ever absent
  const fx = useMotionValue(-9999);
  const fy = useMotionValue(-9999);
  const fr = useMotionValue(400);
  const sx = spot?.sx ?? fx;
  const sy = spot?.sy ?? fy;
  const radius = spot?.radius ?? fr;
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${sx}px ${sy}px, #000 0, #000 100%, transparent 100%)`;

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    const lenis = getLenis();
    if (lenis) {
      lenis.start();
      if (el) lenis.scrollTo(el, { offset: 0 });
    } else {
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* black base layer */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <Bar
          active={active}
          onLogo={() => go("home")}
          onItem={go}
          onToggle={() => setOpen((o) => !o)}
          open={open}
        />
      </header>

      {/* white layer, clipped to the spotlight circle (hero only) */}
      <motion.header
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        animate={{ opacity: spot?.active ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <Bar active={active} overlay />
      </motion.header>

      {/* mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="bg-paper fixed inset-0 z-40 flex flex-col justify-center gap-3 px-[var(--gutter)] lg:hidden"
          >
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className="w-fit text-left"
                >
                  <span
                    className={cn(
                      "font-heading relative inline-block pb-1 text-[2.6rem] leading-[1.1] transition-colors duration-200",
                      isActive ? "text-ink" : "text-ink/35",
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span className="bg-ink absolute bottom-0 left-0 right-0 h-[3px]" />
                    )}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
