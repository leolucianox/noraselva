import { testimonial } from "@/lib/content";

export function Testimonial() {
  return (
    <section id="testimonials" className="snap-section bg-paper grid min-h-svh w-full place-items-center px-[var(--gutter)] py-24 text-center">
      <div>
        <h2 className="font-heading text-ink text-[clamp(3.5rem,10vw,9rem)] leading-[1]">
          {testimonial.title}
        </h2>

        <p className="font-meta text-ink mx-auto mt-12 max-w-[64ch] text-[1.2rem] italic leading-[1.7] tracking-[0.01em]">
          {testimonial.quote}
        </p>
        <p className="font-meta text-ink mt-4 text-[1.2rem] font-bold tracking-[0.02em]">
          {testimonial.author}
        </p>
      </div>
    </section>
  );
}
