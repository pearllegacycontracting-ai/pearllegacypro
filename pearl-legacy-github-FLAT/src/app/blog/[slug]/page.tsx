import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import CTASection from "@/components/sections/CTASection";
import BlogCard from "@/components/sections/BlogCard";
import { blogPosts, siteConfig } from "@/data/site";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  const title = post.metaTitle ?? post.title;
  const description = post.metaDescription ?? post.excerpt;
  return {
    title,
    description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/blog/${post.slug}`,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const date = new Date(post.date).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    datePublished: post.date,
    articleSection: post.category,
    keywords: (post.keywords ?? []).join(", "),
    author: { "@type": "Organization", name: "Pearl Legacy" },
    publisher: {
      "@type": "GeneralContractor",
      name: "Pearl Legacy",
      areaServed: "Greater Toronto Area",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <section className="bg-matte-black text-clean-white pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <Link
              href="/blog"
              className="text-sm text-soft-gray/70 hover:text-gold transition-colors"
            >
              &larr; Back to the Journal
            </Link>
            <div className="flex items-center gap-3 mt-6 mb-6">
              <span className="gold-rule" />
              <span className="eyebrow text-gold">{post.category}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display leading-tight max-w-2xl text-balance">
              {post.title}
            </h1>
            <p className="mt-4 text-soft-gray/70 text-sm tracking-wide">
              {date} &middot; {post.readTime}
            </p>
          </FadeIn>
        </div>
      </section>

      <article className="bg-pearl-white py-16 md:py-20">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="max-w-2xl mx-auto space-y-6">
            {post.content.map((paragraph, i) => (
              <FadeIn key={i} delay={i * 60}>
                <p className="text-charcoal/80 leading-relaxed text-[1.05rem]">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </article>

      <section className="bg-clean-white py-20 md:py-24">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <FadeIn>
            <p className="eyebrow text-gold-dark mb-3">Continue Reading</p>
            <h2 className="text-3xl font-display mb-10">More From the Journal</h2>
          </FadeIn>
          <div className="max-w-3xl border-b border-charcoal/15">
            {related.map((p, i) => (
              <FadeIn key={p.slug} delay={i * 90}>
                <BlogCard post={p} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Planning Your Own Project?"
        body="If this article raised questions specific to your home, we'd be glad to answer them directly."
      />
    </>
  );
}
