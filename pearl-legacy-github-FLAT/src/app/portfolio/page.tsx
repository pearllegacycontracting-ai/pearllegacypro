import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import FullRenovationsGrid from "@/components/sections/FullRenovationsGrid";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse photos of completed full home renovations by Pearl Legacy across Toronto and the GTA.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-matte-black text-clean-white pt-40 pb-20 md:pt-48 md:pb-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">Our Work</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display leading-tight max-w-3xl text-balance">
              Built With Pride
            </h1>
            <p className="mt-6 max-w-2xl text-soft-gray/85 text-lg leading-relaxed">
              A company can describe its standards, but the work should speak
              for itself. Explore photos from completed full home
              renovations across the GTA.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-pearl-white py-20 md:py-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <SectionHeading
              eyebrow="Project Gallery"
              title="Full Renovations"
            />
          </FadeIn>
          <FadeIn delay={100} className="mt-10">
            <FullRenovationsGrid />
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="Have a Project in Mind?"
        body="If you like what you see, let's talk about what's possible for your home. Every project started with a single conversation, just like this one could."
      />
    </>
  );
}
