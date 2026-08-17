import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import CTASection from "@/components/sections/CTASection";
import { aboutValues, founder } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Pearl Legacy, a Toronto-based general contracting and home renovation company built on trust, craftsmanship, and honest communication.",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-matte-black text-clean-white pt-40 pb-24 md:pt-48 md:pb-28">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">About Pearl Legacy</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display leading-tight max-w-3xl text-balance">
              Building More Than Homes. Building a Legacy.
            </h1>
            <p className="mt-6 max-w-2xl text-soft-gray/85 text-lg leading-relaxed">
              Pearl Legacy was founded on a simple idea: every project
              deserves quality craftsmanship, honest communication, and a
              relationship built on trust.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-pearl-white py-24 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="max-w-2xl">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <span className="gold-rule" />
                <span className="eyebrow text-gold-dark">Our Story</span>
              </div>
              <p className="text-charcoal/75 leading-relaxed text-lg">
                We believe construction is about more than materials,
                schedules, and finished spaces. It&rsquo;s about helping
                homeowners create environments where families grow, memories
                are made, and futures are built.
              </p>
              <p className="mt-5 text-charcoal/75 leading-relaxed text-lg">
                That&rsquo;s why our goal has never been simply to complete
                projects. Our goal is to become the company our clients
                confidently call whenever their home needs attention.
              </p>
              <p className="mt-5 font-display italic text-xl text-matte-black">
                Because every detail we build today becomes part of the
                legacy we leave tomorrow.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* MEET THE FOUNDER */}
      <section className="bg-charcoal text-clean-white py-24 md:py-28">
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
                <span className="eyebrow text-gold">Meet the Founder</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display leading-tight text-balance">
                Meet {founder.name}
              </h2>
              <div className="mt-6 space-y-5 text-soft-gray/80 leading-relaxed max-w-xl">
                <p>
                  Construction has never been just a job to me. It&rsquo;s a
                  craft, a responsibility, and an opportunity to create
                  something that lasts.
                </p>
                <p>
                  Over the years, I&rsquo;ve had the opportunity to work
                  alongside experienced professionals across multiple
                  trades, developing hands-on experience in residential
                  construction, renovations, framing, finish carpentry,
                  restoration, and interior finishing.
                </p>
                <p>
                  Those experiences taught me that successful projects are
                  built on more than technical skills alone. They&rsquo;re
                  built on communication, accountability, trust, and respect
                  for the people who invite us into their homes. That&rsquo;s
                  the philosophy that became Pearl Legacy.
                </p>
                <p>
                  My commitment is simple: treat every project with the same
                  level of care, attention to detail, and professionalism I
                  would expect in my own home.
                </p>
              </div>
              <p className="mt-6 font-display italic text-lg text-gold/90">
                Because great craftsmanship builds beautiful spaces. Trust
                builds lasting relationships. And together, they build a
                legacy.
              </p>
              <p className="mt-6 text-sm tracking-wide text-soft-gray/60">
                &mdash; {founder.name}, {founder.role}
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-pearl-white py-24 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <SectionHeading
              eyebrow="Our Values"
              title="The Values Behind Every Project"
              intro="The way we build matters just as much as what we build. These principles guide every decision we make and every project we take on."
              align="center"
              className="mx-auto"
            />
          </FadeIn>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutValues.map((value, i) => (
              <FadeIn key={value.title} delay={i * 100}>
                <div className="bg-clean-white border border-charcoal/10 p-7 h-full hover:border-gold/50 transition-colors duration-500">
                  <span className="font-display text-gold-dark text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl font-display">{value.title}</h3>
                  <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING STATEMENT */}
      <section className="bg-matte-black text-clean-white py-24 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-10 text-center">
          <FadeIn>
            <div className="flex items-center justify-center gap-3 mb-8">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">Our Foundation</span>
              <span className="gold-rule" />
            </div>
            <p className="max-w-2xl mx-auto text-soft-gray/85 text-lg leading-relaxed">
              The foundation of every successful project begins with trust.
              At Pearl Legacy, we&rsquo;re committed to earning that trust
              through craftsmanship, communication, and relationships built
              to last.
            </p>
            <p className="mt-8 font-display italic text-2xl md:text-3xl text-balance max-w-2xl mx-auto">
              Because exceptional construction creates beautiful homes. But
              trust creates lasting partnerships. And together&hellip; they
              build a legacy.
            </p>
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="Ready to Build Something That Lasts?"
        body="Every great project starts with a conversation. Reach out to discuss your renovation, addition, or restoration project with our team."
      />
    </>
  );
}
