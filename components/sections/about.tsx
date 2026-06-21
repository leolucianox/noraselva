import { Marquee } from "@/components/ui/marquee";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="snap-section bg-paper relative w-full min-h-svh md:h-svh md:overflow-hidden">
      <div className="grid min-h-svh grid-cols-1 md:h-full md:min-h-0 md:grid-cols-[34fr_8fr_58fr] md:grid-rows-[minmax(0,1fr)]">
        {/* left — tall photo */}
        <PlaceholderImage
          src={about.leftImage}
          alt="Nora Selva portrait"
          fill
          sizes="34vw"
          className="min-h-[40vh] md:h-full md:min-h-0"
        />

        {/* middle — accent vertical marquee */}
        <div className="bg-brand hidden md:flex md:justify-center md:overflow-hidden">
          <Marquee direction="vertical" speed={24} gap="5rem" className="h-full">
            <span className="font-heading text-ink block text-center text-[2rem] font-bold tracking-[0.02em] [writing-mode:vertical-rl] rotate-180">
              {about.marquee}
            </span>
          </Marquee>
        </div>

        {/* right — copy */}
        <div className="flex min-h-0 flex-col justify-center px-[var(--gutter)] py-16 md:py-12">
          <h2 className="font-heading text-ink text-[clamp(2.4rem,4.4vw,4.6rem)] leading-[1.02]">
            {about.title[0]}
            <br />
            {about.title[1]}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="font-body text-ink max-w-[52ch] text-[1.05rem] leading-[1.5] tracking-[-0.01em]">
              {about.body}
            </p>

            <PlaceholderImage
              src={about.portraitImage}
              alt="Portrait detail"
              width={200}
              height={250}
              className="hidden h-[250px] w-[200px] shrink-0 lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
