import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Pearl Legacy collects, uses, and protects information submitted through this website.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-pearl-white pt-40 pb-24 md:pt-48 md:pb-28">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="gold-rule" />
            <span className="eyebrow text-gold-dark">Legal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display leading-tight mb-6">
            Privacy Policy
          </h1>

          <div className="mb-10 border border-gold/30 bg-clean-white px-6 py-5 text-sm text-charcoal/70 leading-relaxed">
            <strong className="text-matte-black">
              Template notice, not legal advice:
            </strong>{" "}
            this page is a starting-point draft generated for the Pearl
            Legacy website build. It has not been reviewed by a lawyer and
            should be customized and legally reviewed &mdash; particularly
            around Ontario/Canadian privacy law (PIPEDA) and any applicable
            provincial requirements &mdash; before this site collects real
            personal information from the public.
          </div>

          <div className="space-y-8 text-charcoal/80 leading-relaxed">
            <div>
              <h2 className="text-xl font-display text-matte-black mb-3">
                Information We Collect
              </h2>
              <p>
                When you submit the Contact form or the Free Estimate form on
                this site, we collect the information you provide, which may
                include your name, phone number, email address, project
                address or city, and details about your renovation project.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display text-matte-black mb-3">
                How We Use Your Information
              </h2>
              <p>
                We use this information solely to respond to your inquiry,
                prepare estimates, and communicate with you about your
                project. We do not sell or rent your personal information to
                third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display text-matte-black mb-3">
                How We Store and Share Information
              </h2>
              <p>
                Form submissions are sent via email to Pearl Legacy using a
                third-party email delivery service (Resend). That provider
                processes the message contents in order to deliver the email
                and may retain delivery logs according to its own privacy
                policy.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display text-matte-black mb-3">
                Cookies &amp; Analytics
              </h2>
              <p>
                This site does not currently use cookies or analytics
                tracking. If that changes in the future, this section will be
                updated to describe what is collected and how to opt out.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display text-matte-black mb-3">
                Your Rights
              </h2>
              <p>
                You may request a copy of the information we hold about you,
                ask us to correct it, or ask us to delete it, by contacting
                us at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-gold-dark hover:text-gold underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display text-matte-black mb-3">
                Contact Us
              </h2>
              <p>
                Questions about this policy can be sent to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-gold-dark hover:text-gold underline"
                >
                  {siteConfig.email}
                </a>{" "}
                or by phone at {siteConfig.phone}.
              </p>
            </div>

            <p className="text-sm text-charcoal/50">
              Last updated: this page was generated as part of the website
              build and has not yet been assigned a real effective date.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
