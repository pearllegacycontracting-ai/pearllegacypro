import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pearl Legacy to discuss your renovation, addition, or repair project. Serving Toronto and the GTA.",
};

export default function ContactPage() {
  return (
    <section className="bg-matte-black text-clean-white pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">Get in Touch</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display leading-tight max-w-md text-balance">
              Let&rsquo;s Start With a Conversation
            </h1>
            <p className="mt-6 text-soft-gray/80 leading-relaxed max-w-md">
              Whether you have a clear project in mind or you&rsquo;re still
              exploring possibilities, we&rsquo;re happy to talk it through.
              No pressure, no obligation.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="eyebrow text-gold-dark mb-2">Phone</p>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^0-9]/g, "")}`}
                  className="text-lg hover:text-gold transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <p className="eyebrow text-gold-dark mb-2">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-lg hover:text-gold transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <p className="eyebrow text-gold-dark mb-2">Service Area</p>
                <p className="text-lg text-soft-gray/90">
                  {siteConfig.serviceArea}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Button href="/free-estimate" variant="secondary">
                Request a Free Estimate
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <div className="bg-charcoal border border-gold/15 p-8 md:p-10">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
