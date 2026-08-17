import type { Metadata } from "next";
import ServiceImage from "@/components/sections/ServiceImage";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import CTASection from "@/components/sections/CTASection";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Pearl Legacy's general contracting and home renovation services across the GTA, including kitchens, bathrooms, basements, additions, and finish carpentry.",
};

export default function ServicesPage() {
  return (
    <>
      <section id="top" className="bg-matte-black text-clean-white pt-40 pb-20 md:pt-48 md:pb-24 scroll-mt-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">What We Do</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display leading-tight max-w-3xl text-balance">
              Renovation &amp; Contracting Services Across the GTA
            </h1>
            <p className="mt-6 max-w-2xl text-soft-gray/85 text-lg leading-relaxed">
              From full home renovations to focused finishing details, every
              service we offer is guided by the same standard: honest
              planning, skilled craftsmanship, and respect for your home.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Quick navigation */}
      <div className="sticky top-20 md:top-24 z-30 bg-pearl-white/95 backdrop-blur-sm border-b border-charcoal/10">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="flex gap-2.5 overflow-x-auto py-4 no-scrollbar">
            {services.map((service, i) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="flex-shrink-0 px-4 py-2 text-xs tracking-wide border border-charcoal/15 text-charcoal/70 hover:border-gold hover:text-gold-dark transition-colors duration-300 whitespace-nowrap"
              >
                {String(i + 1).padStart(2, "0")} &middot; {service.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-pearl-white">
        {services.map((service, i) => {
          const isEven = i % 2 === 0;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className={`scroll-mt-40 md:scroll-mt-36 py-20 md:py-24 ${
                i % 2 === 1 ? "bg-clean-white" : ""
              }`}
            >
              <div className="mx-auto max-w-content px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                  <FadeIn className={isEven ? "lg:order-1" : "lg:order-2"}>
                    <ServiceImage imageSlug={service.image} label={service.title} ratio="aspect-[5/4]" />
                  </FadeIn>
                  <FadeIn delay={100} className={isEven ? "lg:order-2" : "lg:order-1"}>
                    <span className="eyebrow text-gold-dark">
                      Service {String(i + 1).padStart(2, "0")} of {services.length}
                    </span>
                    <h2 className="mt-4 text-3xl md:text-4xl font-display leading-tight text-balance">
                      {service.title}
                    </h2>
                    <p className="mt-5 text-charcoal/75 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-7">
                      <p className="text-sm font-semibold tracking-wide text-matte-black mb-3">
                        What&rsquo;s Included
                      </p>
                      <ul className="space-y-2">
                        {service.included.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-charcoal/75"
                          >
                            <span className="mt-2 h-1 w-1 rounded-full bg-gold flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-6 text-sm text-charcoal/60 italic leading-relaxed">
                      Ideal for: {service.idealFor}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button href="/free-estimate" variant="primary">
                        Request a Free Estimate
                      </Button>
                      <a
                        href="#top"
                        className="text-xs tracking-wide text-charcoal/50 hover:text-gold-dark transition-colors duration-300"
                      >
                        Back to all services &uarr;
                      </a>
                    </div>
                  </FadeIn>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        title="Not Sure Which Service You Need?"
        body="Every project is different. Tell us about your home and your goals, and we'll help you understand the right path forward, no pressure, no obligation."
      />
    </>
  );
}
