import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { values } from "@/data/site";

export default function WhyChoose() {
  return (
    <section className="bg-charcoal text-clean-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20">
          <FadeIn>
            <SectionHeading
              eyebrow="What Makes Us Different"
              title="Every Project Begins With Trust"
              dark
            />
            <p className="mt-6 text-soft-gray/80 leading-relaxed">
              Every renovation is more than a construction project. It&rsquo;s
              an investment in your home, your family, and your future.
            </p>
            <p className="mt-4 text-soft-gray/80 leading-relaxed">
              Choosing the right contractor isn&rsquo;t just about finding
              someone with the right tools. It&rsquo;s about finding a
              company you can trust to respect your home, communicate
              honestly, and deliver craftsmanship that stands the test of
              time.
            </p>
            <p className="mt-4 text-gold font-display text-lg italic">
              That&rsquo;s the standard Pearl Legacy brings to every project.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 100}>
                <div className="border border-gold/20 p-7 h-full hover:border-gold/60 transition-colors duration-500 bg-matte-black/40">
                  <span className="font-display text-gold text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl font-display">{value.title}</h3>
                  <p className="mt-3 text-sm text-soft-gray/75 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <FadeIn delay={150}>
          <p className="mt-16 text-center font-display italic text-lg md:text-xl text-pearl-white/90 max-w-2xl mx-auto text-balance">
            Exceptional craftsmanship builds beautiful spaces. Trust builds
            lasting relationships. Together, they build a legacy.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
