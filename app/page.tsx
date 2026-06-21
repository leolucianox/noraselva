import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Testimonial } from "@/components/sections/testimonial";
import { Approach } from "@/components/sections/approach";
import { Work } from "@/components/sections/work";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      {/* content sits above the fixed footer and reveals it on scroll */}
      <main className="bg-paper relative z-10 mb-0 md:mb-[44vh]">
        <Hero />
        <About />
        <Services />
        <Testimonial />
        <Approach />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
