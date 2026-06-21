import { Marquee } from "@/components/ui/marquee";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { footer, site } from "@/lib/content";

/**
 * Fixed at the very bottom (z-0). The page content sits above it with a solid
 * background and a bottom margin equal to this footer's height, so scrolling the
 * content up uncovers the footer — a curtain-style reveal.
 */
export function Footer() {
  return (
    <footer className="bg-brand relative z-0 flex flex-col gap-8 overflow-hidden py-8 md:fixed md:inset-x-0 md:bottom-0 md:h-[44vh] md:justify-between md:gap-0 md:py-6">
      {/* scrolling phrase */}
      <Marquee speed={26} gap="4rem">
        <span className="font-heading text-ink text-[clamp(1.4rem,3vw,2.6rem)] font-bold leading-none">
          {footer.marquee}
        </span>
      </Marquee>

      {/* photo strip */}
      <div className="grid grid-cols-3 gap-3 px-[var(--gutter)] lg:grid-cols-6">
        {footer.photos.map((photo, i) => (
          <PlaceholderImage
            key={i}
            src={photo.image}
            alt={photo.caption}
            width={300}
            height={300}
            sizes="(max-width: 1024px) 33vw, 16vw"
            className="aspect-square w-full"
          />
        ))}
      </div>

      {/* baseline */}
      <div className="flex items-center justify-between px-[var(--gutter)]">
        <span className="font-meta text-ink text-[11px] tracking-[0.04em]">{site.name}</span>
        <span className="font-meta text-ink text-[11px] tracking-[0.04em]">
          © {new Date().getFullYear()} — ALL RIGHTS RESERVED
        </span>
      </div>
    </footer>
  );
}
