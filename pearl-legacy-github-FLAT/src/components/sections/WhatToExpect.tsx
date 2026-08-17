import SectionHeading from "@/components/ui/SectionHeading";
import ProcessStep from "@/components/sections/ProcessStep";
import FadeIn from "@/components/ui/FadeIn";
import { processSteps } from "@/data/site";

export default function WhatToExpect() {
  return (
    <section className="bg-matte-black text-clean-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            eyebrow="The Experience"
            title="What You Can Expect When Working With Pearl Legacy"
            intro="Every successful renovation begins with trust and ends with a relationship built on quality, communication, and respect."
            align="center"
            dark
            className="mx-auto"
          />
        </FadeIn>

        <div className="mt-16 max-w-2xl mx-auto">
          {processSteps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 100}>
              <ProcessStep
                number={step.number}
                title={step.title}
                description={step.description}
                isLast={i === processSteps.length - 1}
              />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={150}>
          <p className="mt-6 text-center font-display italic text-lg text-gold/90 max-w-2xl mx-auto text-balance">
            From the first conversation to the final walkthrough, every
            decision is guided by exceptional craftsmanship, honest
            communication, and lasting relationships.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
