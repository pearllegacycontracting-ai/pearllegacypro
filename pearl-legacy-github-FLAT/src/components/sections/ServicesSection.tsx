import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/sections/ServiceCard";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { services } from "@/data/site";

export default function ServicesSection() {
  const featured = services.slice(0, 6);
  return (
    <section className="bg-pearl-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Do"
            title="Building Spaces That Improve the Way You Live"
            intro="Every home tells a different story. Whether you're planning a complete renovation or transforming a single space, our goal is always the same: to deliver exceptional craftsmanship, honest communication, and a construction experience built on trust. At Pearl Legacy, we don't simply renovate homes — we help homeowners create spaces they'll be proud to live in for years to come."
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((service, i) => (
            <FadeIn key={service.slug} delay={i * 90}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={200}>
          <div className="mt-14 flex justify-center">
            <Button href="/services" variant="secondary">
              View All Services
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
