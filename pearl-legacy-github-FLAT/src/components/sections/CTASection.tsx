import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

type CTASectionProps = {
  eyebrow?: string;
  title: string;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  trustItems?: string[];
  closing?: string;
};

export default function CTASection({
  eyebrow = "Let's Build Something Together",
  title,
  body,
  primaryLabel = "Request a Free Estimate",
  primaryHref = "/free-estimate",
  secondaryLabel = "Schedule a Discovery Call",
  secondaryHref = "/contact",
  trustItems = [
    "Free consultation",
    "Transparent pricing",
    "Clear communication",
    "Fully insured",
    "Serving Toronto & the GTA",
  ],
  closing = "Every detail we build today becomes part of the legacy we leave tomorrow.",
}: CTASectionProps) {
  return (
    <section className="relative bg-matte-black bg-noise text-clean-white py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <svg className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <pattern id="cta-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#C8A96B" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <FadeIn>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="eyebrow text-gold">{eyebrow}</span>
            <span className="gold-rule" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display leading-tight text-balance">
            {title}
          </h2>
          <p className="mt-6 text-soft-gray/85 leading-relaxed text-base md:text-lg max-w-2xl mx-auto">
            {body}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={primaryHref} variant="primary">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="ghost">
              {secondaryLabel}
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {trustItems.map((item) => (
              <span
                key={item}
                className="text-xs tracking-wide text-soft-gray/70 flex items-center gap-2"
              >
                <span className="h-1 w-1 rounded-full bg-gold" />
                {item}
              </span>
            ))}
          </div>
          {closing && (
            <p className="mt-12 font-display italic text-gold/90 text-base md:text-lg">
              {closing}
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
