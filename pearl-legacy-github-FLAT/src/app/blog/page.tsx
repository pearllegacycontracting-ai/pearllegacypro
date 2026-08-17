import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";
import BlogCard from "@/components/sections/BlogCard";
import CTASection from "@/components/sections/CTASection";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Renovation planning guides, contractor tips, and home improvement advice for homeowners across Toronto and the GTA.",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-matte-black text-clean-white pt-40 pb-20 md:pt-48 md:pb-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">The Journal</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display leading-tight max-w-3xl text-balance">
              Renovation Planning &amp; Home Improvement Guides
            </h1>
            <p className="mt-6 max-w-2xl text-soft-gray/85 text-lg leading-relaxed">
              Practical, honest guidance for GTA homeowners planning their
              next renovation, addition, or repair.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-pearl-white py-20 md:py-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="max-w-3xl border-b border-charcoal/15">
            {blogPosts.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 70}>
                <BlogCard post={post} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Planning a Renovation of Your Own?"
        body="Reading is a great first step. The next one is a conversation about your specific home and goals."
      />
    </>
  );
}
