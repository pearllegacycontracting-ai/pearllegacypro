import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";
import TestimonialCard from "@/components/sections/TestimonialCard";
import CTASection from "@/components/sections/CTASection";
import { testimonials } from "@/data/site";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Read what GTA homeowners say about working with Pearl Legacy on their kitchen, bathroom, basement, and home renovation projects.",
};

function Star() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#C8A96B">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  );
}

export default function ReviewsPage() {
  const average = (
    testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
  ).toFixed(1);

  return (
    <>
      <section className="bg-matte-black text-clean-white pt-40 pb-20 md:pt-48 md:pb-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">Client Reviews</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display leading-tight max-w-3xl text-balance">
              What Homeowners Say About Working With Us
            </h1>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <span className="text-soft-gray/85">
                {average} average rating from {testimonials.length} GTA
                homeowners
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-charcoal py-20 md:py-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={t.author} delay={i * 90}>
                <TestimonialCard testimonial={t} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Become Our Next Success Story"
        body="Every review started as a first conversation about a homeowner's goals. We'd be glad to have that same conversation with you."
      />
    </>
  );
}
