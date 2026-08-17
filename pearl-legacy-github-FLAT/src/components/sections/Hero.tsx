import Button from "@/components/ui/Button";
import Image from "next/image";

const trustIndicators = [
  "General Contracting & Home Renovations",
  "Serving Toronto & the GTA",
  "Premium Craftsmanship",
  "Clear Communication",
];

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-matte-black">
      {/* background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Modern luxury home renovation exterior at dusk with the Toronto skyline and CN Tower behind it"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] sm:object-[75%_center] lg:object-[80%_center]"
        />
        {/* vertical gradient: darker where the headline/CTA sit, clear near the top/right where the skyline and tower are */}
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black/92 via-matte-black/50 to-transparent" />
        <div className="absolute inset-0 bg-matte-black/15" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <div className="animate-fade-in" style={{ animationDelay: "0ms" }}>
          <Image
            src="/brand/pearl-legacy-monogram.png"
            alt="Pearl Legacy crest"
            width={884}
            height={552}
            priority
            className="h-16 md:h-20 w-auto object-contain mx-auto mb-8"
          />
        </div>
        <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="gold-rule animate-line-grow" />
            <span className="eyebrow text-gold">
              General Contracting &amp; Home Renovations
            </span>
            <span className="gold-rule animate-line-grow" />
          </div>
        </div>

        <h1
          className="animate-fade-up text-clean-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] max-w-4xl text-balance"
          style={{ animationDelay: "300ms" }}
        >
          Built to Last.
          <br />
          <span className="text-gold">Built as a Legacy.</span>
        </h1>

        <p
          className="animate-fade-up mt-8 max-w-xl text-soft-gray/90 text-base md:text-lg leading-relaxed"
          style={{ animationDelay: "500ms" }}
        >
          Pearl Legacy is a GTA-based general contracting and home renovation
          company helping homeowners create spaces built with craftsmanship,
          trust, and long-term value.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col sm:flex-row gap-4"
          style={{ animationDelay: "650ms" }}
        >
          <Button href="/free-estimate" variant="primary">
            Request a Free Estimate
          </Button>
          <Button href="/portfolio" variant="ghost">
            View Our Work
          </Button>
        </div>

        <div
          className="animate-fade-up mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          style={{ animationDelay: "800ms" }}
        >
          {trustIndicators.map((item) => (
            <span
              key={item}
              className="text-xs tracking-wide text-pearl-white/70 flex items-center gap-2"
            >
              <span className="h-1 w-1 rounded-full bg-gold" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1200ms" }}>
        <span className="h-10 w-px bg-gradient-to-b from-gold/70 to-transparent" />
      </div>
    </section>
  );
}
