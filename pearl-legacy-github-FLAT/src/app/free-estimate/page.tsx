import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";
import EstimateForm from "@/components/sections/EstimateForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Request a Free Estimate",
  description:
    "Request a free, no-obligation estimate from Pearl Legacy for your kitchen, bathroom, basement, addition, or full home renovation project in the GTA.",
};

export default function FreeEstimatePage() {
  return (
    <>
      <section className="bg-matte-black text-clean-white pt-40 pb-20 md:pt-48 md:pb-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">Start Your Project</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display leading-tight max-w-3xl text-balance">
              Request a Free Estimate
            </h1>
            <p className="mt-6 max-w-2xl text-soft-gray/85 text-lg leading-relaxed">
              Tell us about your project and we&rsquo;ll follow up within one
              business day. No pressure, no obligation, just an honest
              conversation about your home.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                "Free consultation",
                "Transparent pricing",
                "Fully insured",
                `Serving ${siteConfig.serviceArea}`,
              ].map((item) => (
                <span
                  key={item}
                  className="text-xs tracking-wide text-soft-gray/70 flex items-center gap-2"
                >
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  {item}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-pearl-white py-20 md:py-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <div className="max-w-3xl mx-auto">
              <EstimateForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
