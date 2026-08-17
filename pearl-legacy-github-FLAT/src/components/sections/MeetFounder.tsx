import Image from "next/image";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function MeetFounder() {
  return (
    <section className="bg-pearl-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 items-center">
          <FadeIn>
            <div className="relative overflow-hidden corner-frame aspect-[4/5] max-w-md">
              <span className="cf-tr absolute" />
              <span className="cf-bl absolute" />
              <Image
                src="/images/founder.jpg"
                alt="Lazaro Martinez, founder of Pearl Legacy, at his desk in front of the company logo"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <div className="flex items-center gap-3 mb-5">
              <span className="gold-rule" />
              <span className="eyebrow text-gold-dark">Who We Are</span>
            </div>
            <h2 className="text-3xl md:text-4xl leading-tight text-balance">
              Meet the Founder
            </h2>
            <p className="mt-6 text-charcoal/75 leading-relaxed max-w-xl">
              Pearl Legacy began with a simple belief: every home deserves to
              be treated with the same care its owners have put into
              building a life around it. After years working across the
              GTA&rsquo;s renovation industry, our founder saw too many
              homeowners left in the dark, unsure of timelines, budgets, or
              who to trust.
            </p>
            <p className="mt-4 text-charcoal/75 leading-relaxed max-w-xl">
              Pearl Legacy was built to change that experience &mdash; on
              pride, craftsmanship, accountability, and the belief that
              honest communication is as important as the work itself. Every
              project we take on carries that same standard, from the first
              conversation to the final walkthrough.
            </p>
            <p className="mt-6 font-display italic text-lg text-matte-black">
              &mdash; Built to last. Built as a legacy.
            </p>
            <div className="mt-8">
              <Button href="/free-estimate" variant="secondary">
                Request a Free Estimate
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
